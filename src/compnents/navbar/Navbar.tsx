import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import logo from "../../assets/Gadgethub.png";

const menu = [
  { name: "Boutique", to: "/" },
  { name: "Á propos", to: "/About" },
  { name: "Contacts", to: "/contact" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={`gh-navbar   ${open ? "fill" : ""}`}>
      <div className={`gh-container  ${open ? "nav-opened" : ""}`}>
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <div className="logo-container">
            <img src={logo} alt="" />
          </div>
        </Link>

        <button
          className={`menu-toggle ${open ? "open" : ""}`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((s) => !s)}
        >
          {open ? (
            <IoClose className="menu-icon" />
          ) : (
            <HiMenuAlt3 className="menu-icon" />
          )}
        </button>

        <nav
          className={`nav-links ${open ? "open" : ""}`}
          onClick={() => setOpen(false)}
        >
          <div>
            {menu.map((m) => (
              <NavLink
                key={m.name}
                to={m.to}
                className={({ isActive }) =>
                  `links ${isActive ? "active" : ""}`
                }
                onClick={() => setOpen(false)}
              >
                {m.name}
              </NavLink>
            ))}
          </div>
        </nav>
        <div className="pc-menu">
          {menu.map((m) => (
            <NavLink
              key={m.name}
              to={m.to}
              className={({ isActive }) => `links ${isActive ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {m.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
