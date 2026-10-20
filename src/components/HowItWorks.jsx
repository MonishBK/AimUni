import { 
  MessageCircle, 
  Search, 
  BookOpen, 
  GraduationCap, 
  Plane, 
  ArrowRight 
} from 'lucide-react';
import './scss/HowItWorks.scss';

const stepsData = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Tell us your direction',
    desc: 'A relaxed first conversation to understand your goals, budget, strengths and the life you want abroad.',
    hasArrow: true
  },
  {
    number: '02',
    icon: Search,
    title: 'Shape your shortlist',
    desc: 'We match you with countries, universities and courses that make sense for your story — not just a search result.',
    hasArrow: true
  },
  {
    number: '03',
    icon: BookOpen,
    title: 'Make the application count',
    desc: 'From documents to personal statements, your counsellor keeps every detail clear, honest and on track.',
    hasArrow: true
  },
  {
    number: '04',
    icon: GraduationCap,
    title: 'Secure your next step',
    desc: 'We support offer decisions, scholarships and visa preparation with calm, practical guidance.',
    hasArrow: true
  },
  {
    number: '05',
    icon: Plane,
    title: 'Arrive with a plan',
    desc: 'Pre-departure sessions and arrival support mean you land ready to begin, not figure everything out alone.',
    hasArrow: false
  }
];

export default function HowItWorks() {
  return (
    <section id="process" className="how-it-works-section py-5 py-md-6">
      <div className="container py-4 max-width-wrap mx-auto">
        
        {/* Section Header */}
        <div className="header-wrap mb-5 reveal-on-scroll">
          <span className="eyebrow-text text-uppercase fw-bold d-block mb-3">
            A partnership, not a hand-off
          </span>
          <h2 className="main-headline fw-bold lh-1">
            From “what if?” <br />
            <span className="green-text">to “I’m here.”</span>
          </h2>
        </div>

        {/* 5-Step Process Grid */}
        <div className="process-grid rounded-4 p-4 p-lg-0 border-top border-bottom">
          <div className="row g-0 reveal-stagger">
            {stepsData.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <div key={idx} className="col-12 col-md-6 col-lg process-step-col">
                  <div className="step-card h-100 p-4 p-xl-4 d-flex flex-column justify-content-between">
                    <div>
                      {/* Step Number & Icon Header */}
                      <div className="d-flex align-items-center justify-content-between mb-4">
                        <span className="step-number fw-semibold">{step.number}</span>
                        <IconComponent size={20} className="step-icon text-sage" />
                      </div>

                      {/* Step Title & Description */}
                      <h3 className="step-title fw-bold mb-3">{step.title}</h3>
                      <p className="step-desc text-secondary mb-4">{step.desc}</p>
                    </div>

                    {/* Bottom Arrow Indicator */}
                    <div>
                      {step.hasArrow && (
                        <div className="arrow-indicator text-muted">
                          <ArrowRight size={16} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}