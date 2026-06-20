import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <NavLink to="/" className="navbar-brand" id="navbar-brand">
        <div className="navbar-brand-icon">✦</div>
        <span>TaskFlow</span>
      </NavLink>

      <div className="navbar-right">
        <ul className="navbar-nav">
          <li>
            <NavLink
              to="/"
              id="nav-dashboard"
              className={({ isActive }) => isActive ? 'active' : ''}
              end
            >
              <span>📋</span> Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/add"
              id="nav-add-task"
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              <span>➕</span> Add Task
            </NavLink>
          </li>
        </ul>

        <button
          id="theme-toggle-btn"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}
