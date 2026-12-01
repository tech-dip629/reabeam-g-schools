import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { schoolInfo } from "../data/schoolData";
import "./Header.css";
import schoolLogo from "../assets/school-logo.jpeg";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Staff", path: "/staff" },
        { name: "Gallery", path: "/gallery" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <header>
            <div className="top-bar">
                <p>{schoolInfo.address}</p>

                <div className="top-bar-contacts">
                    <a href={schoolInfo.whatsappLink}>{schoolInfo.whatsapp}</a>
                    <a href={`tel:${schoolInfo.phone}`}>{schoolInfo.phone}</a>
                    <a href={`mailto:${schoolInfo.email}`}>{schoolInfo.email}</a>
                </div>
            </div>

            <nav className="main-nav">
                <Link to="/" className="brand">
                    <span className="brand-logo-frame">
                        <img
                            src={schoolLogo}
                            alt="Reabeam-G Schools logo"
                            className="brand-logo"
                        />
                    </span>

                    <div>
                        <h2>Reabeam-G Schools</h2>
                        <p>Passion for Excellence</p>
                    </div>
                </Link>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

                <div className={`nav-links ${menuOpen ? "active" : ""}`}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                <a
                    href={schoolInfo.whatsappLink}
                    className="nav-whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <span className="whatsapp-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M8.5 8.5c.4 2.5 2.5 4.6 5 5"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                    Chat on WhatsApp
                </a>
            </nav>
        </header>
    );
}

export default Header;
