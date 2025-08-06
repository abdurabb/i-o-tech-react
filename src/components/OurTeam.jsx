import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Phone, Mail } from 'lucide-react';
import { useGetMembers } from '../apis/useDataController'
import Loader from './Loader'
import { toast } from 'react-toastify';
import { IMAGE_BASE_URL } from "../apis/axios";


const OurTeam = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { data, isLoading, error } = useGetMembers()
  useEffect(() => {
    if (error) {
      toast.error("Something Wend Wrong")
    }
  }, [error])

  const itemsPerSlide = 3;
  const totalSlides = Math.ceil((data?.data?.length || 0) / itemsPerSlide);

  const nextSlide = () => {
    if (currentIndex < totalSlides - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const getCurrentSlideMembers = () => {
    const start = currentIndex * itemsPerSlide;
    const end = start + itemsPerSlide;
    return data?.data?.slice(start, end) || [];
  };

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Team</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s
          </p>
        </div>

        {/* Team Slider Container */}

        {
          isLoading ? (
            <>
              <Loader />
            </>
          ) : (
            <div className="relative max-w-6xl mx-auto flex items-center px-4 sm:px-6 lg:px-8">
              {/* Left Arrow */}
              <button onClick={prevSlide} disabled={currentIndex === 0}>
                <ChevronLeft />
              </button>

              {/* Team Members Grid */}
              <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {getCurrentSlideMembers().map((member, idx) => (
                  <div
                    key={`${currentIndex}-${idx}`}
                    className="rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center group"
                  >
                    {/* Profile Image */}
                    <div className="relative mb-6">
                      <div className="w-full h-42 mx-auto rounded-lg overflow-hidden shadow-md">
                        <img
                          src={`${IMAGE_BASE_URL}${member?.image?.formats?.small?.url || member.image?.url}`}
                          alt={member?.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    {/* Member Info */}
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {member?.name}
                      </h3>
                      <p className="text-gray-500 uppercase text-sm font-medium tracking-wide">
                        {member?.role}
                      </p>
                    </div>

                    {/* Contact Icons */}
                    <div className="flex justify-center space-x-4">
                      <a
                        href={`https://wa.me/${member?.watsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 text-black rounded-full flex items-center justify-center transition-transform hover:scale-110"
                        title="WhatsApp"
                      >
                        <MessageCircle size={18} />
                      </a>
                      <a
                        href={`tel:${member?.phone}`}
                        className="w-10 h-10 text-black rounded-full flex items-center justify-center transition-transform hover:scale-110"
                        title="Phone"
                      >
                        <Phone size={18} />
                      </a>
                      <a
                        href={`mailto:${member?.email}`}
                        className="w-10 h-10 text-black rounded-full flex items-center justify-center transition-transform hover:scale-110"
                        title="Email"
                      >
                        <Mail size={18} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Arrow */}
              <button onClick={nextSlide} disabled={currentIndex >= totalSlides - 1}>
                <ChevronRight />
              </button>
            </div>
          )
        }
      </div>
    </section>
  );
};

export default OurTeam;