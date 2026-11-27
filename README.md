# Chirag Gupta — Portfolio Website

A modern, responsive portfolio website built with **React.js** (frontend) and **Node.js/Express** (backend).

## 📁 Project Structure

```
chirag portfolio/
├── client/              # React Frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar.js
│       │   ├── Hero.js
│       │   ├── About.js
│       │   ├── Education.js
│       │   ├── Experience.js
│       │   ├── Research.js
│       │   ├── Skills.js
│       │   ├── Achievements.js
│       │   ├── Publications.js
│       │   ├── Contact.js
│       │   ├── Footer.js
│       │   └── Particles.js
│       ├── styles/
│       │   └── App.css
│       ├── App.js
│       └── index.js
├── server/              # Node.js Backend
│   ├── server.js
│   ├── package.json
│   └── .env
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Backend Setup
```bash
cd server
npm install
npm start        # starts on port 5000
```

### Frontend Setup
```bash
cd client
npm install
npm start        # starts on port 3000
```

### Open in Browser
Navigate to `http://localhost:3000`

## ✨ Features

- **Dark theme** with cyan/purple gradient accents
- **Floating particles** background animation
- **Typewriter effect** on hero section
- **Smooth scroll** navigation with active section highlighting
- **Responsive design** for all screen sizes (mobile hamburger menu)
- **Fade-in animations** on scroll
- **Contact form** connected to Express backend (with optional email via Nodemailer)
- **Timeline** layout for education
- **Card-based** layout for experience, research, and skills

## 🔧 Customization

- **Email sending**: Edit `server/.env` with your Gmail credentials to enable contact form emails
- **Profile photo**: Replace the emoji avatar in `About.js` with your image
- **Resume link**: Update the Google Drive link in `Navbar.js` and `Hero.js`

