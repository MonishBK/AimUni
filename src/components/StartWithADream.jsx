import { ArrowRight } from 'lucide-react';
import './scss/StartWithADream.scss';
import StudentImagination1 from "../assets/images/student_imagination_1.jpeg"
import StudentImagination from "../assets/images/student_imagination.jpeg"

export default function StartWithADream() {
  return (
    <section className="start-with-a-dream-section py-5 py-md-6">
      <div className="container py-4">
        <div className="row align-items-center gx-5 gy-5 max-width-wrap mx-auto">
          
          {/* Left Column: Typography & Action */}
          <div className="col-lg-5 reveal-on-scroll">
            <span className="eyebrow-tag d-block text-uppercase fw-bold mb-3">
              For students with big plans
            </span>

            <h2 className="section-title fw-bold text-dark lh-1 mb-4">
              Start with a <br />
              dream. <br />
              <em className="text-coral fst-italic">Leave with a plan.</em>
            </h2>

            <p className="description-text text-secondary mb-4 pe-lg-3">
              Whether you are still exploring or already comparing universities, we make the next step easier to see. Ask Priyanka a question and get a clear place to begin.
            </p>

            <a 
              href="mailto:infoaimuni@gmail.com" 
              className="btn btn-outline-dark rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center gap-2 email-btn"
            >
              Ask a question by email <ArrowRight size={16} />
            </a>
          </div>

          {/* Right Column: Cards with Images */}
          <div className="col-lg-7">
            <div className="row g-4 reveal-stagger flex-column flex-md-row">
              
              {/* Sage Green Card */}
              <div className="col-12 col-md-6">
                <div className="dream-card card-sage rounded-4 overflow-hidden d-flex align-items-center justify-content-center text-center">
                  <img 
                    src={StudentImagination1}
                    alt="Student imagining university and travel possibilities" 
                    className="dream-card-img"
                  />
                </div>
              </div>

              {/* Peach / Pink Card */}
              <div className="col-12 col-md-6">
                <div className="dream-card card-peach rounded-4 overflow-hidden d-flex align-items-center justify-content-center text-center">
                  <img 
                    src={StudentImagination}
                    alt="Illustrated study abroad journey with books, travel and world landmarks" 
                    className="dream-card-img"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}