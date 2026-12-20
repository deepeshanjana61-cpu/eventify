import { Link, NavLink } from "react-router-dom";
import { Container, Button } from "@mantine/core";
import "./Navbar.css";
function Navbar() {
    return (
        <header className="eventify-navbar">
            <Container size="xl" className="navbar-inner">
                <Link to="/" className="navbar-logo">
                    <span>✦</span> Eventify
                </Link>

                <nav className="navbar-links">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/events">Events</NavLink>
                    <NavLink to="/feedback">Feedback</NavLink>
                </nav>

                <Button
                    component={Link}
                    to="/feedback"
                    color="orange"
                    radius="xl"
                    className="navbar-cta"
                >
                    Share Experience ↗
                </Button>
            </Container>
        </header>
    );
}

export default Navbar;