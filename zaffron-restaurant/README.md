# Zaffron — Modern Indian Kitchen

A production-grade restaurant website built with React.

## Setup

```bash
npm install
npm start
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        ← Sticky navbar, transparent → solid on scroll, mobile menu
│   ├── Hero.jsx          ← Full-screen hero with parallax bg and animations
│   ├── Story.jsx         ← Overlapping images, stats, scroll reveal
│   ├── Menu.jsx          ← Filterable menu grid with category tabs
│   ├── Specials.jsx      ← Dark banner with chef's weekly specials
│   ├── Testimonials.jsx  ← 3-column review cards
│   ├── Reservation.jsx   ← Full form with validation + success state + toast
│   ├── Gallery.jsx       ← Auto-scrolling infinite image strip
│   └── Footer.jsx        ← 4-column footer with links and social
├── data/
│   └── menuItems.js      ← All menu, gallery, testimonial, specials data
├── hooks/
│   └── useScrollReveal.js ← IntersectionObserver for scroll animations
├── App.js
├── index.js
└── index.css             ← Full design system with CSS variables
```

## Features

- Sticky navbar — transparent on hero, solid on scroll
- Hero — full-screen background, staggered text animations
- Menu filtering — tabs filter by category with animation
- Form validation — phone regex, required fields, success screen
- Auto-scrolling gallery — pauses on hover
- Scroll reveal — elements animate in as you scroll
- Fully responsive — hamburger menu on mobile
- Design system — CSS variables for consistent theming

## Deploy on Vercel

```bash
npm run build
# Upload build/ folder to Vercel or Netlify
```

## Resume Talking Points

- "Built a fully responsive restaurant SaaS-style landing page in React with reusable components"
- "Implemented scroll-reveal animations using IntersectionObserver in a custom hook"
- "Added filterable menu grid with React useState, form validation with regex, and toast notifications"
- "Designed a custom CSS design system with variables for theming and consistent spacing"
