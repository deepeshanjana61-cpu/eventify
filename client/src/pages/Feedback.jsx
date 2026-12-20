
import { useState } from "react";
import { createFeedback } from "../services/api";
import "./Feedback.css";

function Feedback() {
    const [form, setForm] = useState({
        name: "",
        event: "",
        rating: "5",
        message: ""
    });

    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRating = (rating) => {
        setForm({ ...form, rating: String(rating) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("");
        setLoading(true);

        try {
            await createFeedback(form);
            setStatus("success");
            setForm({
                name: "",
                event: "",
                rating: "5",
                message: ""
            });
        } catch (error) {
            setStatus(
                error.response?.data?.message || "Unable to submit feedback. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="feedback-page">
            <div className="feedback-container">

                <div className="feedback-heading">
                    <span className="feedback-tag">
                        <span></span> YOUR OPINION MATTERS
                    </span>

                    <h1>
                        Every Experience <br />
                        <span>Deserves to be Heard.</span>
                    </h1>

                    <p>
                        Your feedback helps us create better events.
                        Share your experience and let us know what you think.
                    </p>
                </div>

                <div className="feedback-card">
                    <div className="feedback-card-heading">
                        <div>
                            <span className="feedback-small-label">EVENTIFY FEEDBACK</span>
                            <h2>Share your experience</h2>
                            <p>It only takes a minute to complete.</p>
                        </div>

                        <div className="feedback-icon">✦</div>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="feedback-field">
                            <label htmlFor="name">Your Name</label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="feedback-field">
                            <label htmlFor="event">Select Event</label>
                            <select
                                id="event"
                                name="event"
                                value={form.event}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Choose an event</option>
                                <option value="Technology Conference">
                                    Technology Conference
                                </option>
                                <option value="AI Workshop">AI Workshop</option>
                                <option value="Web Development Bootcamp">
                                    Web Development Bootcamp
                                </option>
                            </select>
                        </div>

                        <div className="feedback-field">
                            <label>Your Rating</label>

                            <div className="rating-selector">
                                <div className="rating-stars">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            className={
                                                star <= Number(form.rating)
                                                    ? "rating-star active"
                                                    : "rating-star"
                                            }
                                            onClick={() => handleRating(star)}
                                            aria-label={`Rate ${star} out of 5`}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>

                                <span className="rating-text">
                                    {Number(form.rating) === 5 && "Excellent"}
                                    {Number(form.rating) === 4 && "Very Good"}
                                    {Number(form.rating) === 3 && "Good"}
                                    {Number(form.rating) === 2 && "Fair"}
                                    {Number(form.rating) === 1 && "Poor"}
                                </span>
                            </div>
                        </div>

                        <div className="feedback-field">
                            <label htmlFor="message">Your Feedback</label>
                            <textarea
                                id="message"
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Tell us what you enjoyed and what we can improve..."
                                rows="5"
                                required
                            />
                            <span className="feedback-hint">
                                Share your thoughts with us.
                            </span>
                        </div>

                        <button
                            type="submit"
                            className="feedback-submit"
                            disabled={loading}
                        >
                            {loading ? "Submitting..." : "Submit Feedback"}
                            <span>↗</span>
                        </button>

                        {status === "success" && (
                            <p className="feedback-message success">
                                ✓ Feedback submitted successfully!
                            </p>
                        )}

                        {status && status !== "success" && (
                            <p className="feedback-message error">
                                {status}
                            </p>
                        )}

                    </form>
                </div>

                <div className="feedback-bottom-note">
                    <span>✦</span>
                    Thank you for helping us make every event better.
                </div>

            </div>
        </section>
    );
}

export default Feedback;
