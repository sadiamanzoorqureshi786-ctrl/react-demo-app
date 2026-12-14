import { Link } from 'react-router-dom';

function initials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function UserListItem({ user }) {
  return (
    <li>
      <Link to={`/users/${user.id}`} className="user-row">
        <span className="avatar" aria-hidden="true">{initials(user.name)}</span>
        <span className="user-main">
          <span className="user-name">{user.name}</span>
          <span className="user-sub">{user.email}</span>
        </span>
        <span className="user-company">{user.company?.name}</span>
      </Link>
    </li>
  );
}
