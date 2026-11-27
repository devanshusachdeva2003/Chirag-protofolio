import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({ type: 'success', message: data.message });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.error });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to send message. Please try again later.' });
    }

    setLoading(false);
  };

  return (
    <section className="section" id="contact" style={{ background: 'var(--bg-darker)' }}>
      <div className="container">
        <div className="section-title fade-in">
          <h2>Get In Touch</h2>
          <div className="underline"></div>
        </div>
        <div className="contact-wrapper fade-in">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              I'm always open to discussing research opportunities, collaborations, or interesting
              projects in materials science. Feel free to reach out!
            </p>
            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="icon-box">📧</div>
                <div className="detail-text">
                  <h4>Email</h4>
                  <p>chiraggupta3263@gmail.com</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="icon-box">📱</div>
                <div className="detail-text">
                  <h4>Phone</h4>
                  <p>+91 8875613413</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="icon-box">📍</div>
                <div className="detail-text">
                  <h4>Location</h4>
                  <p>Anupgarh, Shri Ganganagar, Rajasthan, India</p>
                </div>
              </div>
            </div>
            <div className="social-links">
              <a
                href="https://linkedin.com/in/chiraggupta3"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="LinkedIn"
              >
                in
              </a>
              <a
                href="mailto:chiraggupta3263@gmail.com"
                className="social-link"
                title="Email"
              >
                ✉
              </a>
              <a
                href="https://drive.google.com/drive/folders/16PdB1W98Xg-mWOxn8VdC_J0LLxltQwcx?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="Google Drive — Certificates"
              >
                📂
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message *"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button className="submit-btn" type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {status && (
              <div className={`form-status ${status.type}`}>{status.message}</div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

