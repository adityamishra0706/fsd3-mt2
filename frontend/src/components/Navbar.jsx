import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          Campus Complaint Portal
        </Link>
        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Dashboard
          </NavLink>
          <NavLink to="/submit" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Submit Complaint
          </NavLink>
          <NavLink to="/complaints" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            All Complaints
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
