import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import UserListItem from '../components/UserListItem';
import { Loader, ErrorMessage } from '../components/StatusMessage';
import { getUsers } from '../services/api';
import { filterUsers } from '../utils/validation';

export default function MainPage() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setUsers(await getUsers());
    } catch (err) {
      setError(`Couldn't load people. ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const filtered = useMemo(() => filterUsers(users, query), [users, query]);

  return (
    <>
      <Header />
      <main className="container">
        <div className="page-head">
          <h1>People</h1>
          {!loading && !error && (
            <span className="count">{filtered.length} of {users.length}</span>
          )}
        </div>

        <SearchBar value={query} onChange={setQuery} />

        {loading && <Loader label="Loading people…" />}
        {error && <ErrorMessage message={error} onRetry={loadUsers} />}

        {!loading && !error && (
          filtered.length > 0 ? (
            <ul className="user-list">
              {filtered.map((user) => (
                <UserListItem key={user.id} user={user} />
              ))}
            </ul>
          ) : (
            <p className="empty">No one matches “{query}”. Try a different name or email.</p>
          )
        )}
      </main>
    </>
  );
}
