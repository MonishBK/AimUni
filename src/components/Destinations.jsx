import { ArrowRight } from 'lucide-react';
import './scss/Destinations.scss';
import { useConsultationModal } from '../context/useConsultationModal';

// Image imports
import UnitedKingdom from "../assets/images/uk.avif";
import Canada from "../assets/images/canada.avif";
import Ireland from "../assets/images/ireland.webp";
import Netherlands from "../assets/images/netherlands.jpg";
import France from "../assets/images/france.webp";
import Germany from "../assets/images/germany.jpg";
import Australia from "../assets/images/australia.webp";
import Czechia from "../assets/images/Czechia.jpg";
import UnitedStates from "../assets/images/usa.jpg";
import Poland from "../assets/images/poland.jpg";

const destinationsList = [
  { 
    name: 'United Kingdom', 
    tag: 'LONDON, MANCHESTER & BEYOND', 
    desc: 'World-class universities with a direct route to your future.', 
    badges: ["1-year master’s", "Global rankings"], 
    image: UnitedKingdom,
    cardClass: 'card-featured' // Spans 2 cols wide & 2 rows tall
  },
  { 
    name: 'Canada', 
    tag: 'TORONTO, VANCOUVER & MONTREAL', 
    desc: 'A welcoming, practical education system built for global careers.', 
    badges: ["Post-study work", "Safe & welcoming"], 
    image: Canada,
    cardClass: ''
  },
  { 
    name: 'Ireland', 
    tag: 'DUBLIN & GALWAY', 
    desc: 'Tech, culture and a close-knit student experience in one place.', 
    badges: ["English-taught", "Tech hub"], 
    image: Ireland,
    cardClass: ''
  },
  { 
    name: 'Netherlands', 
    tag: 'AMSTERDAM, DELFT & ROTTERDAM', 
    desc: 'Innovative teaching, bicycles and a truly international classroom.', 
    badges: ["Applied learning", "EU access"], 
    image: Netherlands,
    cardClass: ''
  },
  { 
    name: 'France', 
    tag: 'PARIS, LYON & TOULOUSE', 
    desc: 'Ambitious schools, rich culture and value that travels with you.', 
    badges: ["Creative industries", "Scholarships"], 
    image: France,
    cardClass: ''
  },
  { 
    name: 'Germany', 
    tag: 'BERLIN, MUNICH & HAMBURG', 
    desc: 'Research-led study and a strong launchpad for engineering careers.', 
    badges: ["Low tuition", "Engineering"], 
    image: Germany,
    cardClass: ''
  },
  { 
    name: 'Australia', 
    tag: 'SYDNEY, MELBOURNE & BRISBANE', 
    desc: 'Big ideas, bigger horizons and a vibrant student life.', 
    badges: ["Flexible work", "Sunny cities"], 
    image: Australia,
    cardClass: ''
  },
  { 
    name: 'Czechia', 
    tag: 'PRAGUE & BRNO', 
    desc: 'Beautiful cities and a smart, accessible European education.', 
    badges: ["Value-led", "Historic cities"], 
    image: Czechia,
    cardClass: ''
  },
  { 
    name: 'United States', 
    tag: 'NEW YORK, BOSTON & BEYOND', 
    desc: 'Choose your pace, your campus and the story you want to write.', 
    badges: ["Research", "Campus life"], 
    image: UnitedStates,
    cardClass: ''
  },
  { 
    name: 'Poland', 
    tag: 'WARSAW, KRAKÓW & GDAŃSK', 
    desc: 'Fast-growing cities with ambitious programmes and real value.', 
    badges: ["Affordable", "Growing market"], 
    image: Poland,
    cardClass: ''
  }
];

export default function Destinations() {
  const { openModal } = useConsultationModal();

  return (
    <section id="destinations" className="destinations-section py-5 py-md-6">
      <div className="container py-4 max-width-wrap mx-auto">
        
        {/* Section Header */}
        <div className="row mb-5 align-items-end g-4 reveal-on-scroll">
          <div className="col-lg-7">
            <span className="eyebrow text-uppercase fw-bold text-coral">Find your place in the world</span>
            <h2 className="display-4 fw-bold text-navy mt-3 lh-1" >
              The right <br />destination<br />
              <em className="text-sage fst-italic">changes everything.</em>
            </h2>
          </div>
          <div className="col-lg-5">
            <p className="section-desc text-muted mb-0">
              Every country has a different rhythm, price tag and path to opportunity. We help you choose with your whole life in mind.
            </p>
          </div>
        </div>

        {/* Custom CSS Grid Layout */}
        <div className="destinations-grid reveal-stagger">
          {destinationsList.map((dest, idx) => (
            <article 
              key={idx}
              role="button"
              tabIndex={0}
              onClick={() => openModal({ sourceTag: `Destinations Card - ${dest.name}` })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal({ sourceTag: `Destinations Card - ${dest.name}` });
                }
              }}
              className={`destination-card ${dest.cardClass} rounded-4 text-white p-4 d-flex flex-column justify-content-between position-relative overflow-hidden`}
            >
              {/* GPU-Accelerated Smooth Background Zoom */}
              <div 
                className="card-bg-image" 
                style={{ backgroundImage: `url(${dest.image})` }} 
                aria-hidden="true"
              />

              {/* Content Overlay Top */}
              <div className="position-relative z-2">
                <span className="badge-tag rounded-pill px-3 py-1 text-uppercase mb-3 d-inline-block">
                  {dest.tag}
                </span>
                <h3 className="fw-bold card-title mb-2">{dest.name}</h3>
                <p className="card-desc text-white-50 mb-3">{dest.desc}</p>
              </div>
              
              {/* Content Overlay Bottom */}
              <div className="position-relative z-2 pt-3">
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {dest.badges.map((b, i) => (
                    <span key={i} className="feature-badge rounded-pill px-2 py-1 text-white">
                      {b}
                    </span>
                  ))}
                </div>
                <button 
                  type="button" 
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal({ sourceTag: `Destinations Button - Explore ${dest.name}` });
                  }}
                  className="explore-btn btn p-0 text-white fw-bold d-inline-flex align-items-center gap-2"
                >
                  Explore {dest.name} <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}