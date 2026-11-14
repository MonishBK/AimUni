import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import "./scss/Navbar.scss";
import Logo from "../assets/images/website_logo.jpg";
import { useConsultationModal } from '../context/useConsultationModal';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openModal } = useConsultationModal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleBookCall = () => {
    setMobileMenuOpen(false);
    openModal({ sourceTag: 'Mobile Nav - Book a free call' });
  };

  return (
    <>
      <div className="top-bar bg-dark text-white text-center py-2">
        <span className="animuni-study fw-bold">AimUni STUDY ABROAD GUIDANCE</span>
        <span className="mx-2 opacity-50">·</span>Personal support from your first question to your first day abroad.
      </div>
      
      <header className={`navbar sticky-top border-bottom ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container d-flex align-items-center justify-content-between">
          <a href="#" className="navbar-brand fw-bold text-dark fs-3 text-decoration-none">
            <img src={Logo} alt="AimUni" width={150} height={48}/>
          </a>

          {/* Desktop Nav */}
          <nav className="navbar-items d-none d-lg-flex gap-4 fw-semibold">
            <a href="#destinations" className="text-decoration-none text-secondary">Destinations</a>
            <a href="#process" className="text-decoration-none text-secondary">How it works</a>
            <a href="#fields" className="text-decoration-none text-secondary">Study fields</a>
            <a href="#scholarships" className="text-decoration-none text-secondary">Scholarships</a>
            <a href="#faqs" className="text-decoration-none text-secondary">FAQs</a>
          </nav>

          {/* Desktop Right Actions */}
          <div className="right-navbar d-none d-lg-flex align-items-center gap-3">
            <a href="mailto:infoaimuni@gmail.com" className="text-decoration-none fw-semibold small text-dark">Talk to an adviser</a>
            <button type="button" className="btn primary-button rounded-pill px-3" onClick={() => openModal({ sourceTag: 'Navbar - Book a free call' })}>Book a free call</button>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button 
            type="button" 
            className="btn d-lg-none text-dark border-0 p-1" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu Container */}
        <div className={`mobile-dropdown-menu ${mobileMenuOpen ? 'open' : ''} d-lg-none`}>
          <div className="container py-4 d-flex flex-column gap-3">
            <a href="#destinations" onClick={handleLinkClick} className="mobile-link text-decoration-none">Destinations</a>
            <a href="#process" onClick={handleLinkClick} className="mobile-link text-decoration-none">How it works</a>
            <a href="#fields" onClick={handleLinkClick} className="mobile-link text-decoration-none">Study fields</a>
            <a href="#scholarships" onClick={handleLinkClick} className="mobile-link text-decoration-none">Scholarships</a>
            <a href="#faqs" onClick={handleLinkClick} className="mobile-link text-decoration-none">FAQs</a>
            
            <hr className="my-2 text-muted" />

            <a href="mailto:infoaimuni@gmail.com" onClick={handleLinkClick} className="text-decoration-none fw-semibold text-secondary">Talk to an adviser</a>
            <button type="button" className="btn btn-danger rounded-pill py-2 w-100 mt-1" onClick={handleBookCall}>Book a free call</button>
          </div>
        </div>
      </header>
    </>
  );
}