import { Link } from "react-router-dom";
import { schoolInfo } from "../data/schoolData";
import schoolLogo from "../assets/school-logo.jpeg";
import "./Footer.css";

function Footer() {
    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Staff", path: "/staff" },
        { name: "Gallery", path: "/gallery" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <footer className="site-footer">
            <div className="footer-main">
                <div className="footer-container">
                    <div className="footer-school">
                        <Link to="/" className="footer-brand">
                            <img src={schoolLogo} alt="" />
                            <span>{schoolInfo.name}</span>
                        </Link>
                        <p>
                            Passion for Excellence. Raising great minds and
                            building future leaders in Awotan-Apete, Ibadan
                            since 2016.
                        </p>
                    </div>

                    <nav className="footer-links" aria-label="Footer quick links">
                        <h2>Quick links</h2>
                        <ul>
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path}>{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="footer-contact">
                        <h2>Contact</h2>
                        <address>{schoolInfo.address}</address>
                        <a
                            href={schoolInfo.whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WhatsApp: {schoolInfo.whatsapp}
                        </a>
                        <a href={`tel:${schoolInfo.phone.replace(/\D/g, "")}`}>
                            Phone: {schoolInfo.phone}
                        </a>
                        <a href={`mailto:${schoolInfo.email}`}>
                            {schoolInfo.email}
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-container">
                    <p>
                        © {new Date().getFullYear()} {schoolInfo.name}. All
                        rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
