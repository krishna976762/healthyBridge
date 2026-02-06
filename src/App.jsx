import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSummary from './components/ServicesSummary';
import TestimonialsSummary from './components/TestimonialsSummary';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Booking from './components/Booking';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import './styles.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <ServicesSummary />
      {/* <TestimonialsSummary /> */}
      <About />
      <Services />
      {/* <Testimonials /> */}
      <Blog />
      {/* <Contact /> */}
      <Booking /> 
      <Newsletter />
      <Footer /> 
    </div>
  );
}

export default App;