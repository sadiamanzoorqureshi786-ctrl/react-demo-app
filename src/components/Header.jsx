import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { phone, logout } = useAuth();
  return (
    <header className="header">
      <Link to="/" className="brand">People Directory</Link>
      <div className="header-right">
        <span className="header-phone">{phone}</span>
        <button type="button" className="btn btn-ghost" onClick={logout}>
          Log out
        </button>
      </div>
    </header>
  );
}
