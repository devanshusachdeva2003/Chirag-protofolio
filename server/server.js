const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Portfolio Data API
app.get('/api/portfolio', (req, res) => {
  res.json({
    name: "Chirag Gupta",
    title: "M.Sc. Physics | Materials Science Researcher",
    tagline: "Passionate about High-Temperature Ceramics, Thermal Barrier Coatings & Advanced Materials Characterization",
    email: "chiraggupta3263@gmail.com",
    phone: "+91 8875613413",
    location: "Anupgarh, Shri Ganganagar, Rajasthan, India",
    linkedin: "https://linkedin.com/in/chiraggupta3",
    driveLink: "https://drive.google.com/drive/folders/16PdB1W98Xg-mWOxn8VdC_J0LLxltQwcx?usp=drive_link"
  });
});

// Contact Form API
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }

  // For demo purposes, just log and respond
  console.log('Contact form submission:', { name, email, subject, message });

  // If you want to enable email sending, configure these env variables:
  // EMAIL_USER, EMAIL_PASS, EMAIL_TO
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO || 'chiraggupta3263@gmail.com',
        subject: `Portfolio Contact: ${subject || 'New Message'}`,
        html: `
          <h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          <p><strong>Message:</strong> ${message}</p>
        `,
      });

      return res.json({ success: true, message: 'Message sent successfully!' });
    } catch (error) {
      console.error('Email error:', error);
      return res.status(500).json({ error: 'Failed to send email. Please try again.' });
    }
  }

  res.json({ success: true, message: 'Message received successfully!' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

