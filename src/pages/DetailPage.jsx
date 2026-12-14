import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import { Loader, ErrorMessage } from '../components/StatusMessage';
import { getUserById, getPostsByUser } from '../services/api';

export default function DetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDetails = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [userData, postData] = await Promise.all([
        getUserById(id),
        getPostsByUser(id),
      ]);
      setUser(userData);
      setPosts(postData);
    } catch (err) {
      setError(`Couldn't load this person. ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  return (
    <>
      <Header />
      <main className="container">
        <Link to="/" className="back-link">← Back to people</Link>

        {loading && <Loader label="Loading details…" />}
        {error && <ErrorMessage message={error} onRetry={loadDetails} />}

        {!loading && !error && user && (
          <article className="detail">
            <h1>{user.name}</h1>
            <p className="muted">@{user.username}</p>

            <dl className="detail-grid">
              <div><dt>Email</dt><dd><a href={`mailto:${user.email}`}>{user.email}</a></dd></div>
              <div><dt>Phone</dt><dd>{user.phone}</dd></div>
              <div><dt>Website</dt><dd>{user.website}</dd></div>
              <div><dt>Company</dt><dd>{user.company?.name}<br /><span className="muted">{user.company?.catchPhrase}</span></dd></div>
              <div><dt>Address</dt><dd>{user.address?.street}, {user.address?.suite}<br />{user.address?.city} {user.address?.zipcode}</dd></div>
            </dl>

            <h2>Posts ({posts.length})</h2>
            <ul className="post-list">
              {posts.map((post) => (
                <li key={post.id}>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                </li>
              ))}
            </ul>
          </article>
        )}
      </main>
    </>
  );
}
