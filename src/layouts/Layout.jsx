import React from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Layout = () => {
  const scrollTargets = useSelector((state) => state.root.scrollTargets);

  const scrollToTeam = () => {
    if (scrollTargets.team !== null) {
      window.scrollTo({ top: scrollTargets.team, behavior: 'smooth' });
    }
  };

  const scrollToTestimonials = () => {
    if (scrollTargets.testimonials !== null) {
      window.scrollTo({ top: scrollTargets.testimonials, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar scrollToTeam={scrollToTeam} scrollToTestimonials={scrollToTestimonials} />
      <div className="flex-grow">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
