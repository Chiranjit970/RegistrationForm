# Registration & Login Form

A modern, responsive Registration & Login form with tab switcher, social buttons, password visibility toggle, and live password strength meter.

## Features
- **Tabbed forms**: Switch between Login and Register
- **Social buttons**: Google and Facebook placeholders
- **Password visibility toggle**
- **Password strength meter**: Live feedback with visual meter
- **Basic client-side validation**
- **Responsive layout**

## Tech Stack
- **HTML5**
- **CSS3** (Flexbox, responsive design)
- **Vanilla JavaScript**
- **Font Awesome** (icons via CDN)

## Getting Started
1. Clone or download the repository.
2. Open `index.html` directly in your browser, or serve locally using a simple HTTP server.
   - Example (Node): `npx serve .`
   - Example (Python): `python -m http.server 8000`

## Project Structure
```
.
├── images/
│   └── user-avatar.svg
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Usage
- Use the tabs to switch between Login and Register.
- On Register, password strength updates as you type.
- Demo alerts simulate success; integrate with a backend as needed.

## Notes
- Social login buttons are placeholders (no OAuth flow wired).
- Customize styles in `styles.css` (colors, spacing, etc.).

## License
This project is open source. Use and modify as needed.