import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { useAuthContext } from '../hooks/useAuthContext.js';
import { DEFAULT_LOGO, NAV_LINKS } from '../utils/constants.js';

const Navbar = () => {
  const { user, profile, role, logout } = useAuthContext();
  const [isOpen, setIsOpen] = useState(false);

  const filteredLinks = NAV_LINKS.filter(
    (item) => !item.roles || item.roles.includes(role),
  );

  return (
    <nav className="navbar navbar-expand-sm navbar-dark">
      <div className="container-fluid flex flex-wrap items-center justify-between">
        <Link className="navbar-brand" to="/">
          <img
            src={DEFAULT_LOGO}
            alt="Colegio de Montalban"
            className="h-10 w-auto rounded-full bg-white/10 p-1"
          />
          <span>Colegio de Montalban</span>
        </Link>
        <button
          className="navbar-toggler border border-white/30 px-3 py-2 text-white md:hidden"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <i className="bi bi-list text-xl" />
        </button>

        <div
          className={`w-full md:w-auto md:flex ${isOpen ? 'block' : 'hidden'} md:block`}
        >
          <ul className="navbar-nav me-auto flex flex-col gap-1 py-3 md:flex-row md:py-0">
            {filteredLinks.map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'bg-white/10' : ''}`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  <i className={item.icon} /> <span className="d-none d-sm-inline">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="border-t border-white/20 pt-3 md:border-t-0 md:pt-0">
            {user ? (
              <div className="flex flex-column flex-sm-row items-start items-sm-center gap-2 gap-sm-4">
                <div className="text-sm">
                  <p className="font-semibold text-truncate" style={{ maxWidth: '200px' }}>{profile?.displayName || user.email}</p>
                  <p className="text-white/70 capitalize">{role}</p>
                </div>
                <button type="button" className="btn btn-outline-secondary btn-sm w-100 w-sm-auto" onClick={logout}>
                  <i className="bi bi-box-arrow-right" /> Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" className="btn btn-outline-secondary btn-sm w-100 w-sm-auto">
                  <i className="bi bi-box-arrow-in-right" /> Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

