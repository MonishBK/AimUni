import { ArrowRight } from 'lucide-react';
import './scss/ApplicationPlan.scss';
import { useConsultationModal } from '../context/useConsultationModal';

export default function ApplicationPlan() {
  const { openModal } = useConsultationModal();
  return (
    <section id="scholarships" className="application-plan-section py-5 py-md-6">
      <div className="container py-4 max-width-wrap mx-auto">
        <div className="row align-items-center gx-5 gy-5">
          
          {/* Left Column: Heading & Text */}
          <div className="col-lg-7 reveal-on-scroll">
            <span className="eyebrow-tag text-uppercase fw-bold d-block mb-3">
              Make your next step clearer
            </span>

            <h2 className="section-title fw-bold text-white">
              A brilliant education <br />
              needs a <em className="navy-text fst-italic">realistic plan.</em>
            </h2>

            <p className="description-text mb-4 pe-lg-3">
              Scholarships, funding routes and honest budgeting are part of the conversation from day one. We help you compare the full picture before you apply.
            </p>

            <button 
              type="button"
              onClick={() => openModal()}
              className="btn rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2 cta-btn"
            >
              Ask about your application <ArrowRight size={16} />
            </button>
          </div>

          {/* Right Column: Tilted Application Card Graphic */}
          <div className="col-lg-5 d-flex justify-content-center reveal-on-scroll">
            <div className="card-graphic-wrapper position-relative">
              
              {/* Tilted Yellow Plan Card */}
              <div className="plan-card rounded-5 p-2 p-md-4 shadow-lg d-flex flex-column justify-content-between">
                
                {/* Top Bar inside Card */}
                <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-1">
                  <span className="card-subhead fw-bold text-navy uppercase" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>
                    AIMUNI / APPLICATION PLAN
                  </span>
                  <span className="step-tag fw-bold text-muted uppercase" style={{ fontSize: '10px', letterSpacing: '0.1em' }}>
                    STEP BY STEP
                  </span>
                </div>

                {/* Pill Badges inside Card */}
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="card-pill rounded-pill px-3 py-2 fw-semibold">COURSE</span>
                  <span className="card-pill rounded-pill px-3 py-2 fw-semibold">ENGLISH</span>
                  <span className="card-pill rounded-pill px-3 py-2 fw-semibold">VISA</span>
                </div>

                {/* Bottom Card Title */}
                <div>
                  <h3 className="card-title fw-bold text-navy lh-1 mb-0">
                    Clear next steps
                  </h3>
                  <span className="subtext text-navy opacity-75 fst-italic float-end mt-1" style={{ fontSize: '11px' }}>
                    from first question
                  </span>
                </div>

              </div>

              {/* Floating Green Badge */}
              <div className="floating-badge rounded-circle d-flex align-items-center justify-content-center text-center text-white fw-bold shadow">
                <span>PLAN<br />WITH<br />CLARITY</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}