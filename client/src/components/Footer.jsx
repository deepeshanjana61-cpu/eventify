
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="eventify-footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <span>✦</span> Eventify
                    </Link>

                    <p>
                        Discover experiences, share your voice,
                        and make every event memorable.
                    </p>
                </div>

                <div className="footer-links">
                    <h4>Explore</h4>
                    <Link to="/">Home</Link>
                    <Link to="/events">Events</Link>
                    <Link to="/feedback">Feedback</Link>
                </div>

                <div className="footer-links">
                    <h4>Get Involved</h4>
                    <Link to="/events">Discover Events</Link>
                    <Link to="/feedback">Share Experience</Link>
                </div>

                <div className="footer-contact">
                    <span>HAVE SOMETHING TO SHARE?</span>
                    <h3>Your voice matters.</h3>
                    <Link to="/feedback" className="footer-cta">
                        Give Feedback ↗
                    </Link>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Eventify. All rights reserved.</p>
                <p>Made for better experiences <span>✦</span></p>
            </div>
        </footer>
    );
}

export default Footer;
