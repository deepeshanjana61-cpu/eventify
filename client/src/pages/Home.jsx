
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@mantine/core";
import "./Home.css";

const events = [
    {
        title: "Technology Summit",
        category: "TECHNOLOGY",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
        className: "event-image-one"
    },
    {
        title: "Creative Workshop",
        category: "CREATIVITY",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900",
        className: "event-image-two"
    },
    {
        title: "Music & Celebration",
        category: "ENTERTAINMENT",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
        className: "event-image-three"
    }
];

const testimonials = [
    {
        name: "Amit Verma",
        role: "Technology Conference Attendee",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
        message: "The event was wonderfully organised. Everything was smooth, engaging and memorable. Looking forward to attending again!"
    },
    {
        name: "Priya Sharma",
        role: "AI Workshop Participant",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        message: "I really enjoyed the interactive sessions and the opportunity to connect with new people. A truly valuable experience."
    },
    {
        name: "Neha Verma",
        role: "Creative Workshop Guest",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150",
        message: "A great experience from beginning to end. The atmosphere, arrangements and overall experience were excellent."
    }
];

function Home() {
    useEffect(() => {
        const elements = document.querySelectorAll(".reveal");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="home-page">

            {/* HERO SECTION */}
            <section className="dynamic-hero">

                <div className="hero-circle hero-circle-one"></div>
                <div className="hero-circle hero-circle-two"></div>
                <div className="hero-circle hero-circle-three"></div>

                <div className="hero-content">

                    <div className="hero-label">
                        <span className="label-dot"></span>
                        THE EVENT FEEDBACK PLATFORM
                    </div>

                    <h1>
                        Every Event.
                        <br />
                        Every <span>Experience.</span>
                        <br />
                        One Platform.
                    </h1>

                    <p className="hero-description">
                        Discover events, share your experiences, and
                        make every moment count. Your voice makes
                        every next event better.
                    </p>

                    <div className="hero-buttons">
                        <Button
                            component={Link}
                            to="/events"
                            className="hero-primary-button"
                            radius="xl"
                        >
                            Explore Events <span>↗</span>
                        </Button>

                        <Button
                            component={Link}
                            to="/feedback"
                            className="hero-secondary-button"
                            radius="xl"
                            variant="outline"
                        >
                            Share Feedback
                        </Button>
                    </div>

                    {/* TRUST SECTION */}
                    <div className="hero-trust">

                        <div className="trust-avatars">
                            <img
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                                alt="Event participant"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                                alt="Event participant"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100"
                                alt="Event participant"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100"
                                alt="Event participant"
                            />
                        </div>

                        <div className="trust-content">
                            <div className="trust-stars">★★★★★</div>
                            <p>Every voice makes a difference.</p>
                        </div>

                    </div>
                </div>

                {/* HERO VISUAL */}
                <div className="hero-visual">

                    <div className="visual-orange-orbit"></div>
                    <div className="visual-orange-circle"></div>

                    <div className="hero-photo hero-photo-main">
                        <img
                            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000"
                            alt="People attending a conference"
                        />
                    </div>

                    <div className="hero-photo hero-photo-small">
                        <img
                            src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=700"
                            alt="Live event audience"
                        />
                    </div>

                    <div className="floating-review">
                        <span className="review-star">★</span>
                        <div>
                            <strong>Share your rating</strong>
                            <p>Your feedback matters</p>
                        </div>
                    </div>

                    <div className="floating-note">
                        <span>✦</span>
                        Your voice matters
                    </div>

                    <div className="visual-dot visual-dot-one"></div>
                    <div className="visual-dot visual-dot-two"></div>

                </div>

                <div className="hero-bottom-text">
                    <span>DISCOVER</span>
                    <span className="bottom-line"></span>
                    <span>EXPERIENCE</span>
                    <span className="bottom-line"></span>
                    <span>SHARE</span>
                </div>

            </section>

            {/* INTRO SECTION */}
            <section className="home-intro reveal">

                <div className="intro-label">
                    MORE THAN JUST EVENTS
                </div>

                <h2>
                    Great moments deserve
                    <br />
                    <span>to be remembered.</span>
                </h2>

                <p>
                    An event is more than a gathering. It is an experience
                    shaped by people, moments, and memories. Share yours
                    with Eventify.
                </p>

            </section>

            {/* EVENT SHOWCASE */}
            <section className="home-showcase reveal">

                <div className="showcase-heading">
                    <div>
                        <span className="intro-label">
                            EXPLORE THE EXPERIENCES
                        </span>

                        <h2>
                            Moments worth <span>sharing.</span>
                        </h2>
                    </div>

                    <Link to="/events" className="showcase-link">
                        View all events ↗
                    </Link>
                </div>

                <div className="showcase-grid">

                    {events.map((event, index) => (
                        <Link
                            to="/events"
                            className={`showcase-item ${event.className}`}
                            key={event.title}
                        >
                            <img src={event.image} alt={event.title} />

                            <div className="showcase-number">
                                0{index + 1}
                            </div>

                            <div className="showcase-overlay">
                                <span>{event.category}</span>
                                <h3>{event.title}</h3>
                            </div>

                            <div className="showcase-arrow">↗</div>
                        </Link>
                    ))}

                </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section className="home-testimonials reveal">

                <div className="testimonials-heading">
                    <span className="intro-label">
                        REAL EXPERIENCES
                    </span>

                    <h2>
                        What Our <span>Attendees</span> Say
                    </h2>

                    <p>
                        Hear from people who have experienced our events.
                    </p>
                </div>

                <div className="testimonials-grid">

                    {testimonials.map((testimonial) => (
                        <article
                            className="testimonial-card"
                            key={testimonial.name}
                        >
                            <div className="testimonial-quote">“</div>

                            <div className="testimonial-stars">
                                ★★★★★
                            </div>

                            <p className="testimonial-text">
                                “{testimonial.message}”
                            </p>

                            <div className="testimonial-author">

                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                />

                                <div className="testimonial-author-info">
                                    <h4>
                                        {testimonial.name}
                                        <span className="verified-badge">
                                            ✓
                                        </span>
                                    </h4>

                                    <p>{testimonial.role}</p>
                                </div>

                            </div>
                        </article>
                    ))}

                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="home-process reveal">

                <div className="process-heading">
                    <span className="intro-label">
                        SIMPLE. MEANINGFUL. EFFECTIVE.
                    </span>

                    <h2>
                        Your experience.
                        <br />
                        <span>Three simple steps.</span>
                    </h2>
                </div>

                <div className="process-grid">

                    <div className="process-card">
                        <div className="process-number">01</div>
                        <div className="process-icon">◉</div>
                        <h3>Discover</h3>
                        <p>
                            Explore exciting events and find experiences
                            worth attending.
                        </p>
                    </div>

                    <div className="process-card process-highlight">
                        <div className="process-number">02</div>
                        <div className="process-icon">✦</div>
                        <h3>Experience</h3>
                        <p>
                            Attend events, enjoy every moment, and
                            create memories.
                        </p>
                    </div>

                    <div className="process-card">
                        <div className="process-number">03</div>
                        <div className="process-icon">↗</div>
                        <h3>Share</h3>
                        <p>
                            Rate your experience and help make future
                            events better.
                        </p>
                    </div>

                </div>
            </section>

            {/* FEEDBACK CTA */}
            <section className="home-feedback reveal">

                <div className="cta-circle cta-circle-one"></div>
                <div className="cta-circle cta-circle-two"></div>

                <div className="cta-content">
                    <span>YOUR VOICE. YOUR IMPACT.</span>

                    <h2>
                        Have a story
                        <br />
                        <strong>to share?</strong>
                    </h2>

                    <p>
                        Tell us what made your event special.
                        Your feedback can inspire something better.
                    </p>

                    <Button
                        component={Link}
                        to="/feedback"
                        className="cta-button"
                        radius="xl"
                    >
                        Share Your Experience ↗
                    </Button>
                </div>

                <div className="cta-decoration">✳</div>
            </section>

        </div>
    );
}

export default Home;
