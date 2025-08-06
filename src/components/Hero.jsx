import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Lorem Ipsum",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
      background: "/home.jpg"
    },
    {
      id: 2,
      title: "Professional Excellence",
      description: "Delivering outstanding results through innovative solutions and cutting-edge technology. We transform ideas into reality with precision and creativity.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
      background: "/home.jpg"
    },
    {
      id: 3,
      title: "Innovation Forward",
      description: "Leading the way in digital transformation and modern business solutions. Experience the future of technology with our comprehensive services.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face",
      background: "/home.jpg"
    },
    {
      id: 4,
      title: "Global Impact",
      description: "Making a difference worldwide through sustainable practices and community-focused initiatives. Join us in building a better tomorrow.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face",
      background: "/home.jpg"
    },
    {
      id: 5,
      title: "Creative Solutions",
      description: "Unleashing creativity to solve complex challenges and deliver exceptional experiences. Where imagination meets implementation.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop&crop=face",
      background: "/home.jpg"
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{ 
          backgroundImage: `url('${slides[currentSlide].background}')`,
          filter: 'sepia(30%) saturate(80%) brightness(0.7)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-orange-300 transition-colors duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft size={48} className="drop-shadow-lg" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 text-white hover:text-orange-300 transition-colors duration-300"
        aria-label="Next slide"
      >
        <ChevronRight size={48} className="drop-shadow-lg" />
      </button>

      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            
            <div className="text-white space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 transform transition-all duration-700 ease-out">
                {slides[currentSlide].title}
              </h1>
              
              <p className="text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl transform transition-all duration-700 ease-out delay-200 opacity-90">
                {slides[currentSlide].description}
              </p>
              
              <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Read More
              </button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-96 lg:w-96 lg:h-[480px] rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-700 ease-out">
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute left-8 top-3/4 transform -translate-y-1/2 z-20 flex flex-col space-y-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 border-2 border-white/50 ${
              currentSlide === index
                ? 'bg-white scale-125 border-white'
                : 'bg-white/20 hover:bg-white/40 hover:scale-110'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;