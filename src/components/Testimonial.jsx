import { useState, useEffect, useCallback } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import './scss/Testimonial.scss';

const testimonialsData = [
  {
    id: 1,
    quote: "AimUni helped me understand my options and feel ready for my next step in the UK.",
    student: "AimUni Student · Now studying in the UK"
  },
  {
    id: 2,
    quote: "I never thought getting into a top Canadian university could feel this structured and calm.",
    student: "AimUni Student · Now studying in Canada"
  },
  {
    id: 3,
    quote: "From course shortlisting to visa interviews, having Priyanka in my corner made all the difference.",
    student: "AimUni Student · Now studying in Ireland"
  },
  {
    id: 4,
    quote: "The honest budgeting advice saved me from hidden surprises. Absolutely life-changing guidance.",
    student: "AimUni Student · Now studying in Germany"
  }
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
      setIsAnimating(false);
    }, 250); // Matches CSS transition duration
  }, []);

  const handlePrev = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
      setIsAnimating(false);
    }, 250);
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [handleNext]);

  const current = testimonialsData[currentIndex];

  return (
    <section className="testimonial-section py-5 py-md-6">
      <div className="container py-4 max-width-wrap mx-auto">
        <div className="row align-items-center gx-5 gy-5">
          
          {/* Left Column: Heading */}
          <div className="col-lg-5 reveal-on-scroll">
            <span className="eyebrow-tag text-uppercase fw-bold d-block mb-3">
              The human bit matters
            </span>

            <h2 className="section-title fw-bold text-navy lh-1 mb-4">
              Good advice <br />
              <em className="coral-text fst-italic">feels like this.</em>
            </h2>

            {/* Navigation Arrows */}
            <div className="d-flex align-items-center gap-2 mt-4">
              <button 
                type="button" 
                onClick={handlePrev} 
                className="carousel-control-btn btn rounded-circle d-flex align-items-center justify-content-center p-0"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button 
                type="button" 
                onClick={handleNext} 
                className="carousel-control-btn btn rounded-circle d-flex align-items-center justify-content-center p-0"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
              
              <span className="ms-3 text-muted small fw-semibold">
                0{currentIndex + 1} / 0{testimonialsData.length}
              </span>
            </div>
          </div>

          {/* Right Column: Sage Testimonial Card with Animation */}
          <div className="col-lg-7 reveal-on-scroll">
            <div className={`testimonial-card rounded-5 p-4 p-md-5 d-flex flex-column justify-content-between ${isAnimating ? 'fade-out' : 'fade-in'}`}>
              
              {/* Sparkles / Star Rating Icons */}
              <div className="d-flex align-items-center gap-1 mb-4 text-coral">
                {[...Array(5)].map((_, i) => (
                  <Sparkles key={i} size={18} className="sparkle-icon" />
                ))}
              </div>

              {/* Quote Content */}
              <blockquote className="quote-text text-navy lh-sm mb-4">
                “{current.quote}”
              </blockquote>

              {/* Student Tag / Subtitle */}
              <span className="student-tag text-uppercase fw-bold">
                {current.student}
              </span>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}