# Line Studio - Content Marketing Agency

A modern, dark-themed portfolio website recreated in React, inspired by the original Webflow design.

## Features

- **Hero Section** with scroll animation (text moves left on scroll)
- **Responsive Navigation** with mobile menu
- **Featured Works** showcase
- **Services** section with parallax effects
- **Testimonials** and stats
- **Blog** section
- **Newsletter** signup in footer
- **Smooth animations** and transitions
- **Dark theme** with accent colors

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Instrument Sans font

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Works.jsx
│   ├── Testimonials.jsx
│   ├── Services.jsx
│   ├── Blog.jsx
│   ├── CTA.jsx
│   └── Footer.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Key Features Explained

### Hero Section Scroll Animation

The hero section features a unique scroll animation where the main text "CONTENT MARKETING AGENCY" moves to the left as you scroll down the page. This is achieved using:

- `useState` to track scroll position
- `useEffect` to listen to scroll events
- CSS `transform: translateX()` to move the text

### Responsive Design

All components are fully responsive and adapt to different screen sizes using Tailwind CSS breakpoints.

## Customization

### Colors

Edit `tailwind.config.js` to customize colors:

```js
colors: {
  primary: '#000000',
  accent: '#00f0a0',
}
```

### Fonts

The project uses Instrument Sans font from Google Fonts. You can change it in `src/index.css`.

## License

This project is for educational purposes.
