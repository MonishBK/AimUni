import { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import './scss/StudyFields.scss';
import { useConsultationModal } from '../context/useConsultationModal';

const FIELD_TO_INTEREST = {
  business: 'mba',
  computing: 'msc_computer_science',
  engineering: 'msc_mechanical_engineering',
  arts: 'not_sure',
  law: 'law',
};

const studyFieldsData = [
  {
    id: 'business',
    label: 'Business & leadership',
    pathTag: 'A PATH WITH POTENTIAL',
    badgeText: 'Practical fit',
    title: 'Build a career that can cross borders.',
    desc: 'From entrepreneurship to finance, find programmes that put you close to ambitious companies and practical experience.',
    buttonText: 'Get course guidance'
  },
  {
    id: 'computing',
    label: 'Computing & technology',
    pathTag: 'HIGH-DEMAND SKILLS',
    badgeText: 'Global tech hubs',
    title: 'Shape the future with cutting-edge tech.',
    desc: 'Explore computer science, AI, and software engineering degrees at universities leading digital innovation worldwide.',
    buttonText: 'Explore tech courses'
  },
  {
    id: 'engineering',
    label: 'Engineering',
    pathTag: 'INNOVATION & DESIGN',
    badgeText: 'Industry-accredited',
    title: 'Engineer solutions for real-world problems.',
    desc: 'From mechanical to renewable energy, connect with top-tier labs and industry placements across top global universities.',
    buttonText: 'Find engineering paths'
  },
  {
    id: 'arts',
    label: 'Art, Literature and Languages',
    pathTag: 'CREATIVITY & CULTURE',
    badgeText: 'Global perspectives',
    title: 'Express ideas that shape society and culture.',
    desc: 'Explore literature, visual arts, and languages at universities known for creative vitality, critical insight, and vibrant international communities.',
    buttonText: 'Explore arts & languages'
  },
  {
    id: 'law',
    label: 'Law',
    pathTag: 'JUSTICE & GLOBAL PRACTICE',
    badgeText: 'International acclaim',
    title: 'Master the systems that shape the modern world.',
    desc: 'From corporate governance to international human rights, pursue prestigious law degrees with globally recognised qualification pathways.',
    buttonText: 'Explore law programmes'
  }
];

export default function StudyFields() {
  const [activeTab, setActiveTab] = useState(studyFieldsData[0]);
  const { openModal } = useConsultationModal();

  return (
    <section id="fields" className="study-fields-section py-5 py-md-6">
      <div className="container py-4 max-width-wrap mx-auto">
        <div className="row align-items-center gx-5 gy-5">
          
          {/* Left Column: Heading & Subject Pills */}
          <div className="col-lg-5 reveal-on-scroll">
            <span className="eyebrow-text text-uppercase fw-bold d-block mb-3">
              Make a smart subject choice
            </span>

            <h2 className="main-heading fw-bold lh-1 mb-4">
              Your course
              should fit <em className="coral-text fst-italic">you.</em>
            </h2>

            <p className="body-desc text-secondary mb-4 pe-lg-2">
              A course title only tells you so much. We look at teaching style, graduate outcomes, city, cost and the kind of person you want to become.
            </p>

            {/* Subject Filter Pills */}
            <div className="d-flex flex-wrap gap-2 pt-2">
              {studyFieldsData.map((field) => (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => setActiveTab(field)}
                  className={`pill-btn btn rounded-pill px-3 py-2 text-sm ${
                    activeTab.id === field.id ? 'active' : ''
                  }`}
                >
                  {field.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Dark Navy Feature Card */}
          <div className="col-lg-7 reveal-on-scroll">
            <div className="feature-card rounded-5 p-4 p-md-5 text-white position-relative overflow-hidden shadow-lg">
              
              {/* Background Geometric Circles */}
              <div className="bg-circle circle-top-right"></div>
              <div className="bg-circle circle-bottom-left"></div>

              {/* Card Header Elements */}
              <div className="d-flex align-items-center justify-content-between position-relative z-2 mb-5">
                <div className="icon-badge d-flex align-items-center justify-content-center rounded-4 text-white">
                  <Mail size={22} />
                </div>
                <span className="badge-tag rounded-pill px-3 py-2 text-white-100 border border-white-20 small">
                  {activeTab.badgeText}
                </span>
              </div>

              {/* Card Content */}
              <div className="position-relative z-2">
                <span className="path-tag text-uppercase fw-bold d-block mb-3" style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#f1c579' }}>
                  {activeTab.pathTag}
                </span>

                <h3 className="card-headline fw-bold display-5 mb-3 lh-1">
                  {activeTab.title}
                </h3>

                <p className="card-desc text-white-50 mb-4 me-lg-4">
                  {activeTab.desc}
                </p>

                <button 
                  type="button" 
                  onClick={() => openModal({ 
                    interest: FIELD_TO_INTEREST[activeTab.id] || 'not_sure',
                    sourceTag: `Study Fields - ${activeTab.label}`
                  })}
                  className="btn btn-light rounded-pill px-4 py-3 fw-bold text-dark d-inline-flex align-items-center gap-2 card-action-btn"
                >
                  {activeTab.buttonText} <ArrowRight size={16} />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}