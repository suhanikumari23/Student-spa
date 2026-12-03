import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <main className="contact-page">
      <section className="contact-heading">
        <span className="tag">GET IN TOUCH</span>
        <h1>Contact Us</h1>
        <p>Have a question? Send us a message.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <h2>Let's Connect</h2>
          <p>
            We welcome your questions, suggestions, and feedback
            about EduVerse.
          </p>
          <div className="contact-detail">📧 eduverse@example.com</div>
          <div className="contact-detail">📍 India</div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Write your message"
            rows="5"
            maxLength="300"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <p className="character-count">
            {formData.message.length}/300 characters
          </p>

          <button type="submit" className="primary-btn">
            Send Message
          </button>

          {submitted && (
            <p className="success-message">
              Your message has been submitted successfully!
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Contact;