import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { openServiceModal, closeServiceModal } from '../redux/rootReducer';
import ModalServices from './ModalServices';
import { Modal } from '@mui/material';
import { Menu, Close, Search } from '@mui/icons-material';



const Navbar = ({ scrollToTeam, scrollToTestimonials }) => {
    const dispatch = useDispatch();
    const isModalOpen = useSelector(state => state.root.isServiceModalOpen);
    const [menuOpen, setMenuOpen] = useState(false);
    const isTeamInView = useSelector((state) => state.root.isTeamInView);

    return (
        <nav
            className={`${(isModalOpen) || (isTeamInView)  ? 'bg-[#4B2615]' : 'bg-transparent'
                } text-white fixed w-full z-50 transition-colors duration-300 px-4 py-3`}
        >
            <div className="flex justify-between items-center max-w-7xl mx-auto">
                {/* Logo - Only show when modal is open */}
                {isModalOpen ? (
                    <div className="text-lg font-bold">
                        <img src="/logo.png" alt="LOGO" className="h-14" />
                    </div>
                ) : (
                    <div className="text-lg font-bold">
                        {/* Empty div to maintain layout */}
                    </div>
                )}

                {/* Center Menu Items */}
                <ul className="hidden md:flex gap-8 items-center">
                    <li><a href="#home" className="hover:text-gray-300 transition-colors">About us</a></li>
                    <li onClick={() => dispatch(openServiceModal())} className="cursor-pointer hover:text-gray-300 transition-colors">Services ↓</li>
                    <li><button onClick={scrollToTeam} className="hover:text-gray-300 transition-colors">Our Team</button></li>
                    <li><a href="#blogs" onClick={scrollToTestimonials} className="hover:text-gray-300 transition-colors">Blogs</a></li>
                    <li><a href="#contact" className="hover:text-gray-300 transition-colors">Contact Us</a></li>
                </ul>

                {/* Right Side - Search Icon and Book Appointment */}
                <div className="hidden md:flex items-center gap-4">
                    <Search className="text-white cursor-pointer hover:text-gray-300 transition-colors" />
                    <button className="bg-transparent border border-white text-white px-4 py-2 rounded hover:bg-white hover:text-[#441f13] transition-all duration-300">
                        Book Appointment
                    </button>
                </div>

                {/* Hamburger Menu (Mobile) */}
                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <Close /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu - Only show when modal is not open */}
            {menuOpen && !isModalOpen && (
                <div className="md:hidden mt-4 space-y-4 bg-[#441f13] p-4 rounded">
                    <ul className="flex flex-col gap-4">
                        <li><a href="#home" onClick={() => setMenuOpen(false)}>About us</a></li>
                        <li onClick={() => { dispatch(openServiceModal()); setMenuOpen(false); }}>Services</li>
                        <li><button onClick={() => { scrollToTeam(); setMenuOpen(false); }}>Our Team</button></li>
                        <li><a href="#blogs" onClick={() => { scrollToTestimonials(); setMenuOpen(false) }}>Blogs</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a></li>
                    </ul>
                    <div className="flex items-center gap-4 mt-4">
                        <Search className="text-white" />
                        <button className="bg-transparent border border-white text-white px-4 py-2 rounded">
                            Book Appointment
                        </button>
                    </div>
                </div>
            )}

            {/* Modal */}
            <Modal open={isModalOpen} onClose={() => dispatch(closeServiceModal())}>
                <ModalServices onClose={() => dispatch(closeServiceModal())} />
            </Modal>
        </nav>
    );
};

export default Navbar;