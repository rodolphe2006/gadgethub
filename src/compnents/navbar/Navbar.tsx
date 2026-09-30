import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import logo from "../../assets/Gadgethub.png";
import { FaUser, FaUserCircle, FaBookOpen } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";
import Logout from "../logout/logout";
import SearchBar from "../searchContainer/searchbar/SearchBar";

const actions = [
  { icon: <FaUser className="icon" />, name: "Compte", to: "/Authentication" },
  { icon: <TiShoppingCart className="icon" />, name: "Panier", to: "/Pannier" },
];

type NavbarProps = {
  hideSearch?: boolean;
  disableSticky?: boolean;
};

export default function Navbar({
  hideSearch = false,
  disableSticky = false,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user } = useAuth();
  const notification = useNotification();
  const visibleActions = user
    ? actions.filter((action) => action.name !== "Compte")
    : actions;

  // Cart navigation is protected while the account action is replaced by Profile.
  const handleAction = (to: string) => {
    if (to === "/Pannier" && !user) {
      notification.setStatus("info");
      notification.setMessage({
        h1: "Connexion requise",
        p: "Veuillez vous connecter pour accéder à votre panier.",
      });
      notification.setDisplay(true);
      navigate("/Authentication");
      return;
    }

    navigate(to);
  };

  useEffect(() => {
    const handleScroll = () =>
      setScrolled(!disableSticky && window.scrollY > 0);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [disableSticky]);

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", handleOutsideClick);
  }, [profileMenuOpen]);

  return (
    <nav
      className={`gh-navbar ${open ? "fill nav-is-open" : ""} ${scrolled ? "is-scrolled" : ""}`}
    >
      <div
        className={`gh-container  ${open ? "nav-opened" : ""} ${hideSearch && "new-menu"} `}
      >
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
          <Logout />
          <div className="menu-container">
            <div className="profil-cart ">
              {visibleActions.map((a, index) => (
                <button key={index} onClick={() => handleAction(a.to)}>
                  {a.icon} {a.name}
                </button>
              ))}
            </div>
            <button className="contact" onClick={() => navigate("/about")}>
              {" "}
              <FaBookOpen /> À propos
            </button>
          </div>
        </nav>
        {!hideSearch && (
          <SearchBar
            type="text"
            onSelect={(id) => {
              if (id) {
                navigate(`/?product=${encodeURIComponent(id)}`);
              } else {
                navigate("/");
              }
            }}
            onSearch={(query) => {
              navigate(query ? `/?search=${encodeURIComponent(query)}` : "/");
            }}
          />
        )}
        <div className="pc-menu-wrapper" ref={profileMenuRef}>
          <div className="pc-menu">
            <div className="profil-cart">
              {user && (
                <button
                  aria-label="Profil"
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="true"
                  title="Profil"
                  onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
                >
                  <FaUserCircle className="icon" />
                </button>
              )}
              {visibleActions.map((a, index) => (
                <button key={index} onClick={() => handleAction(a.to)}>
                  {a.icon}
                </button>
              ))}
            </div>

            <button className="contact" onClick={() => navigate("/about")}>
              <FaBookOpen /> À propos
            </button>
          </div>
          {user && (
            <div
              className={`profile-dropdown ${profileMenuOpen ? "is-open" : ""}`}
              aria-hidden={!profileMenuOpen}
            >
              <Logout />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
