import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <NavLink to="/" className="logo">
          Fresh<span>Plate</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About &amp; Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
