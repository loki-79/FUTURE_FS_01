// src/App.js
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Specials from './components/Specials';
import Testimonials from './components/Testimonials';
import Reservation from './components/Reservation';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';
import './index.css';

export default function App() {
  useScrollReveal();
  return (
    <>
      <Navbar />
      <Hero />
      <Story />
      <Menu />
      <Specials />
      <Testimonials />
      <Reservation />
      <Gallery />
      <Footer />
    </>
  );
}
