import { NavLink } from 'react-router-dom';

const NavBar = () => (
  <nav>
    <NavLink to="/" end>Home</NavLink>
    <NavLink to="/about">About</NavLink>
    <NavLink to="/contact">Contact</NavLink>
  </nav>
);

export default NavBar;
