import { useState } from 'react';

export default function About() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="container about-page">
      <div className="about-box">
        <h1>About Us</h1>
        <p>
          FreshPlate is a small team passionate about good food and great
          service. This simple two-page website was built together as a React
          team project using React Router and basic state.
        </p>
        <ul className="contact-info">
          <li><strong>Email:</strong> hello@freshplate.com</li>
          <li><strong>Phone:</strong> +234 800 123 4567</li>
          <li><strong>Location:</strong> Lagos, Nigeria</li>
        </ul>
      </div>

      {/* <div className="contact-box">
        <h2>Contact Us</h2>
        {submitted && (
          <p className="success-msg">
            Thank you for reaching out! We will reply soon.
          </p>
        )}
        <form onSubmit={handleSubmit} className="contact-form">
          <label>
            Name
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Message
            <textarea
              rows="4"
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="btn">
            Send Message
          </button>
        </form>
      </div> */}
    </section>
  );
}
