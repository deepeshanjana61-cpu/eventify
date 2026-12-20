
import { Link } from "react-router-dom";
import { Badge, Button, Container, Text, Title } from "@mantine/core";
import "./Events.css";

const events = [
    {
        id: 1,
        number: "01",
        title: "Technology Conference",
        category: "TECHNOLOGY",
        date: "25 January 2027",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
        description: "Explore tomorrow's technology and connect with industry leaders."
    },
    {
        id: 2,
        number: "02",
        title: "AI Innovation Workshop",
        category: "WORKSHOP",
        date: "10 February 2027",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
        description: "Discover artificial intelligence and the future of machine learning."
    },
    {
        id: 3,
        number: "03",
        title: "Web Development Bootcamp",
        category: "DEVELOPMENT",
        date: "20 February 2027",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200",
        description: "Learn modern development skills and build something amazing."
    }
];

const categories = [
    {
        icon: "✦",
        title: "Technology",
        description: "Discover new ideas and innovations."
    },
    {
        icon: "♫",
        title: "Workshops",
        description: "Learn practical and creative skills."
    },
    {
        icon: "✧",
        title: "Networking",
        description: "Meet people and build connections."
    }
];

function Events() {
    return (
        <main className="events-page">

            <Container size="xl">

                {/* HERO */}
                <section className="events-hero">

                    <Badge
                        color="orange"
                        variant="light"
                        radius="xl"
                        className="events-hero-badge"
                    >
                        EXPERIENCES THAT INSPIRE
                    </Badge>

                    <Title order={1}>
                        Discover Events.
                        <br />
                        <span>Make Memories.</span>
                    </Title>

                    <Text className="events-subtitle">
                        From inspiring conferences to hands-on workshops,
                        find experiences that bring people together.
                    </Text>

                    <Button
                        component={Link}
                        to="/feedback"
                        color="orange"
                        radius="xl"
                        size="lg"
                        className="events-hero-button"
                    >
                        Share Your Experience ↗
                    </Button>

                </section>

                {/* FEATURED EVENTS */}
                <section className="event-showcase">

                    <div className="event-showcase-heading">
                        <div>
                            <span className="events-section-label">
                                WHAT'S COMING UP
                            </span>
                            <h2>
                                Upcoming <span>Experiences.</span>
                            </h2>
                        </div>

                        <p>Discover something worth experiencing.</p>
                    </div>

                    <div className="event-showcase-grid">

                        {events.map((event) => (
                            <article
                                className={`event-showcase-card event-card-${event.id}`}
                                key={event.id}
                            >

                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="event-card-image"
                                />

                                <div className="event-card-gradient"></div>

                                <div className="event-card-top">
                                    <span className="event-number">
                                        EVENT {event.number}
                                    </span>

                                    <span className="event-card-arrow">
                                        ↗
                                    </span>
                                </div>

                                <div className="event-card-content">

                                    <Badge
                                        color="orange"
                                        variant="filled"
                                        radius="xl"
                                        className="event-category-badge"
                                    >
                                        {event.category}
                                    </Badge>

                                    <h2>{event.title}</h2>

                                    <p className="event-card-date">
                                        {event.date}
                                    </p>

                                    <p className="event-card-description">
                                        {event.description}
                                    </p>

                                    <Link
                                        to="/feedback"
                                        className="event-feedback-link"
                                    >
                                        Give feedback <span>↗</span>
                                    </Link>

                                </div>

                            </article>
                        ))}

                    </div>
                </section>

                {/* CATEGORIES */}
                <section className="event-intro">

                    <Badge color="orange" variant="light" radius="xl">
                        EXPLORE MORE
                    </Badge>

                    <Title order={2}>
                        Find Your Kind of <span>Experience.</span>
                    </Title>

                    <Text c="dimmed">
                        Something exciting is waiting around every corner.
                    </Text>

                </section>

                <section className="event-categories">

                    {categories.map((item, index) => (
                        <article
                            className="category-card"
                            key={item.title}
                        >
                            <div className="category-card-top">
                                <div className="category-icon">
                                    {item.icon}
                                </div>
                                <span>0{index + 1}</span>
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                            <Link to="/feedback">
                                Share your experience ↗
                            </Link>
                        </article>
                    ))}

                </section>

                {/* FINAL CTA */}
                <section className="events-cta">

                    <div className="events-cta-decoration">✳</div>

                    <div className="events-cta-content">
                        <span>YOUR EXPERIENCE MATTERS</span>

                        <h2>
                            Been to an event
                            <br />
                            <strong>recently?</strong>
                        </h2>

                        <p>
                            Tell us about it. Your feedback helps us
                            create better experiences.
                        </p>
                    </div>

                    <Button
                        component={Link}
                        to="/feedback"
                        color="dark"
                        radius="xl"
                        size="lg"
                        className="events-cta-button"
                    >
                        Give Feedback ↗
                    </Button>

                </section>

            </Container>

        </main>
    );
}

export default Events;
