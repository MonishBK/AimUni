import { Globe2, ArrowRight, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import "./scss/Hero.scss"
import { Avatar } from 'antd';
import GlobeImage from "../assets/images/globe.png"
import { useConsultationModal } from '../context/useConsultationModal';

export default function Hero() {
  const { openModal } = useConsultationModal();
  return (
    <section id="top" className="hero-section container-fluid position-relative overflow-hidden pt-5 py-md-6">
      <div className="hero-grid"></div>
      <div className="inner-hero-session container d-flex align-items-center ">
        <div className="row align-items-center w-100 mx-auto gx-5 gy-5">
          
          {/* Left Column: Content */}
          <div className="hero-left col-lg-6 position-relative z-2">
            <div className="clear-way-pill mb-4 d-inline-flex align-items-center gap-2 rounded-pill border px-3 py-2 text-uppercase fw-bold text-[#527262]" style={{ fontSize: '11px', letterSpacing: '0.12em' }}>
              <Globe2 size={14} /> A clearer way to study abroad
            </div>
            
            <h1 className="lh-1 mb-4">
              Your world<br />
              <span className="text-[#e85f4b]">starts here.</span>
            </h1>
            
            <p className="lead text-[#526078] mb-4" style={{ maxWidth: '485px' }}>
              Choosing where to study is a big decision. We make it feel possible — with expert guidance from your first question to your first day abroad.
            </p>
            
            <div className="d-flex flex-column flex-sm-row gap-3">
              <button 
                type="button" 
                onClick={() => openModal()}
                className="btn primary-button rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center justify-content-center gap-3 shadow-sm"
              >
                Start with a free consultation <ArrowRight size={17} />
              </button>
              
              <a 
                href="#destinations" 
                className="btn secondry-button rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center justify-content-center gap-2 bg-white bg-opacity-50 text-decoration-none text-dark"
              >
                Explore destinations <ArrowDownRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Column: Graphic Hub Shape */}
          <div className="hero-right col-lg-6 position-relative text-center d-flex justify-content-center">
            <div className="hero-graphic-container position-relative">
              
              {/* 1. Static Oval Background */}
              <div className="static-oval-bg"></div>

              {/* 2. Static Floating Red/Orange Arrow Button */}
              <a href="#destinations" className="static-arrow-btn d-flex align-items-center justify-content-center text-white text-decoration-none" aria-label="Explore">
                <ArrowUpRight size={24} />
              </a>

              {/* 3. Animated PNG Image & Illustration */}
              <div className="animated-image-wrapper">
                <img 
                  src={GlobeImage}
                  alt="Illustrated globe surrounded by books, landmarks and a graduation cap" 
                  className="img-fluid hero-illustration-img" 
                />
              </div>

              {/* 4. Bottom Floating Card Badge */}
              <div className="floating-location-card d-flex align-items-center gap-3 p-3 rounded-4 shadow-sm text-start bg-white">
                <div className="icon-circle rounded-circle d-flex align-items-center justify-content-center text-white">
                  <MapPin size={18} />
                </div>
                <div>
                  <h6 className="mb-0 fw-bold text-dark fs-6">Where will you go?</h6>
                  <small className="text-muted" style={{ fontSize: '12px' }}>Global destinations, one right fit</small>
                </div>
              </div>

            </div>
          </div>

          <div className="personal-guidance-list">
              <Avatar.Group
                max={{
                  count: 4,
                  style: {
                    backgroundColor: '#e8e8e8',
                    color: '#333',
                  },
                }}
              >
                {[
                  { letter: 'A', color: '#E85F4B' },
                  { letter: 'M', color: '#527262' },
                  { letter: 'R', color: '#5278C5' },
                  { letter: 'S', color: '#A16DB5' },
                ].map(({ letter, color }) => (
                  <Avatar
                    key={letter}
                    style={{
                      backgroundColor: color,
                      color: '#fff',
                      fontWeight: 600,
                    }}
                  >
                    {letter}
                  </Avatar>
                ))}
              </Avatar.Group>
            <span className='ms-3'>Personal guidance for students and families</span>
          </div>
        </div>
      </div>
        <div className="header-bottom container">
          <div className="sessions">
            Personal <span>guidance</span>
          </div>
          <div className="sessions">
            Global <span>destinations</span>
          </div>
          <div className="sessions">
            Beyond <span>admission & arrival</span>
          </div>
        </div>
    </section>
  );
}