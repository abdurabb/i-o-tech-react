import React, { useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setTeamInView, setScrollTarget } from '../redux/rootReducer';
import Hero from '../components/Hero';
import OurTeam from '../components/OurTeam';
import Testimonials from '../components/Testimonials';

const Home = () => {
  const dispatch = useDispatch();
  const teamRef = useRef(null);
  const testimonialsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        dispatch(setTeamInView(entry.isIntersecting));
      },
      { threshold: 0.4 }
    );

    if (teamRef.current) observer.observe(teamRef.current);
    return () => {
      if (teamRef.current) observer.unobserve(teamRef.current);
    };
  }, [dispatch]);

  useEffect(() => {
    const setOffsets = () => {
      if (teamRef.current) {
        dispatch(setScrollTarget({ section: 'team', offsetTop: teamRef.current.offsetTop }));
      }
      if (testimonialsRef.current) {
        dispatch(setScrollTarget({ section: 'testimonials', offsetTop: testimonialsRef.current.offsetTop }));
      }
    };

    setOffsets();
    window.addEventListener('resize', setOffsets);
    return () => window.removeEventListener('resize', setOffsets);
  }, [dispatch]);

  return (
    <>
      <Hero />
      <div ref={teamRef}>
        <OurTeam />
      </div>
      <div ref={testimonialsRef}>
        <Testimonials />
      </div>
    </>
  );
};

export default Home;
