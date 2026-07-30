import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('access_token');

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/login');
  };

  if (!token) return null;

  const linkClass = (path) =>
    `px-3 py-2 rounded text-sm font-medium transition ${
      location.pathname === path
        ? 'bg-slate-700 text-white'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-1">
            <Link to="/dashboard" className="text-white font-bold text-lg mr-4">
              Library
            </Link>
            <Link to="/dashboard" className={linkClass('/dashboard')}>
              Dashboard
            </Link>
            <Link to="/authors" className={linkClass('/authors')}>
              Authors
            </Link>
            <Link to="/categories" className={linkClass('/categories')}>
              Categories
            </Link>
            <Link to="/books" className={linkClass('/books')}>
              Books
            </Link>
            <Link to="/my-library" className={linkClass('/my-library')}>
              My Library
            </Link>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded text-sm font-medium transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
