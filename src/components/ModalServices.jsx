import React, { useEffect } from 'react';
import { useGetServices } from '../apis/useDataController'
import Loader from './Loader'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


const ModalServices = ({ onClose }) => {
  const navigate = useNavigate()
  const { data, isLoading, error } = useGetServices()
  useEffect(() => {
    if (error) {
      toast.error("Something Wend Wrong")
    }
  }, [error])


  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50  bg-opacity-40 flex justify-center items-start pt-20"
      onClick={handleBackdropClick}
    >
      <div
        className="bg-[#4B2615] w-full max-w-6xl mx-auto h-1/2 pt-10 px-6 md:px-12 lg:px-16 xl:px-24 text-white overflow-y-auto rounded shadow-lg"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-6 mt-14 text-white text-2xl font-bold"
        >
          &times;
        </button>
        {
          isLoading ? (
            <>
              <Loader />
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-6 text-sm">
              {(data?.data || []).map((service, index) => (
                <div
                  onClick={() => {
                    onClose();
                    navigate(`/services/${service.id}`);
                  }}
                  key={index} className="leading-relaxed hover:cursor-pointer">
                  {service?.title}
                </div>
              ))}
            </div>
          )
        }

      </div>
    </div>
  );
};

export default ModalServices;
