import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav__brand">My cv</div>

      <nav className="nav__links">
        <NavLink className="link" to="/" end>Home</NavLink>
        <NavLink className="link" to="/about">About</NavLink>
        <NavLink className="link" to="/skills">Skills</NavLink>
        <NavLink className="link" to="/projects">Projects</NavLink>
        <NavLink className="link" to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}
