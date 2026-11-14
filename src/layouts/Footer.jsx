import { Mail, MessageCircle, Phone, Clock, ArrowRight } from 'lucide-react';
import './scss/Footer.scss';
import Logo from "../assets/images/website_logo.png"
import { useConsultationModal } from '../context/useConsultationModal';

export default function Footer() {
  const { openModal } = useConsultationModal();
  return (
    <footer className="footer-section pt-5 pb-4 text-white">
      <div className="container max-width-wrap mx-auto">
        
{/* Pre-Footer CTA Card */}
<div className="pre-footer-card rounded-5 p-4 p-md-5 mb-5 position-relative overflow-hidden reveal-on-scroll">
  {/* Background Decorative Rings */}
  <div className="cta-circle-ring"></div>

  {/* Changed align-items-center to align-items-end */}
  <div className="row align-items-end position-relative z-2 gy-4">
    <div className="col-lg-8">
      <span className="eyebrow-tag text-uppercase fw-bold d-block mb-3">
        One conversation can change the map
      </span>

      <h2 className="cta-headline fw-bold lh-1 mb-3">
        Let’s make your <br />
        <span className="gold-text">next move clearer.</span>
      </h2>

      <p className="cta-desc text-white-50 mb-4">
        Tell Priyanka where you are starting from. She will help you see where you could go.
      </p>

      {/* Contact Direct Links */}
      <div className="d-flex flex-wrap align-items-center gap-3 gap-md-4 contact-inline text-white-50 small">
        <a href="mailto:infoaimuni@gmail.com" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
          <Mail size={15} /> infoaimuni@gmail.com
        </a>
        <a href="https://wa.me/919739881992" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
          <MessageCircle size={15} /> WhatsApp: +91 97398 81992
        </a>
        <a href="tel:+919035351000" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
          <Phone size={15} /> Call: +91 90353 51000
        </a>
      </div>
    </div>

    {/* Align column content to bottom-right on desktop */}
    <div className="col-lg-4 text-lg-end d-flex justify-content-lg-end align-items-end">
      <button 
        type="button"
        onClick={() => openModal({ sourceTag: 'Footer - Book your free consultation' })}
        className="btn btn-danger rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2 consultation-btn"
      >
        Book your free consultation <ArrowRight size={17} />
      </button>
    </div>
  </div>
</div>

        {/* Divider Line */}
        <hr className="border-secondary opacity-25 my-5" />

        {/* Main Footer Column Grid */}
        <div className="row gy-4 mb-5 reveal-stagger">
          
          {/* Col 1: Brand / Slogan */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-brand mb-3">
              <span className="brand-badge bg-white text-dark fw-bold px-3 py-2 rounded-3 d-inline-block">
                <img src={Logo} alt="animUni" width={150} height={48} />
              </span>
            </div>
            <p className="text-white-50 small mb-1">Beyond admission.</p>
            <p className="text-white-50 small">Beyond arrival.</p>
          </div>

          {/* Col 2: Explore */}
          <div className="col-lg-3 col-md-6">
            <h6 className="footer-title text-uppercase fw-bold mb-3">Explore</h6>
            <ul className="list-unstyled footer-links mb-0 small">
              <li className="mb-2"><a href="#destinations" className="text-white-50 text-decoration-none">Destinations</a></li>
              <li className="mb-2"><a href="#fields" className="text-white-50 text-decoration-none">Study fields</a></li>
              <li><a href="#process" className="text-white-50 text-decoration-none">How it works</a></li>
            </ul>
          </div>

          {/* Col 3: Support */}
          <div className="col-lg-3 col-md-6">
            <h6 className="footer-title text-uppercase fw-bold mb-3">Support</h6>
            <ul className="list-unstyled footer-links mb-0 small">
              <li className="mb-2"><a href="#scholarships" className="text-white-50 text-decoration-none">Scholarships</a></li>
              <li className="mb-2"><a href="#faqs" className="text-white-50 text-decoration-none">FAQs</a></li>
              <li><a href="mailto:infoaimuni@gmail.com" className="text-white-50 text-decoration-none">Contact Priyanka</a></li>
            </ul>
          </div>

        {/* Col 4: Get In Touch */}
          <div className="col-lg-3 col-md-6">
            <h6 className="footer-title text-uppercase fw-bold mb-3">Get in touch</h6>
            <div className="get-in-touch-info small text-white-50">
              <p className="fw-bold text-white mb-2">Priyanka Madhukumar</p>
              
              <p className="mb-2">
                <a href="mailto:infoaimuni@gmail.com" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
                  <Mail size={14} /> infoaimuni@gmail.com
                </a>
              </p>

              <p className="mb-2">
                <a href="https://wa.me/919739881992" target="_blank" rel="noopener noreferrer" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
                  <MessageCircle size={14} /> WhatsApp +91 97398 81992
                </a>
              </p>

              <p className="mb-2">
                <a href="tel:+919035351000" className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
                  <Phone size={14} /> Call +91 90353 51000
                </a>
              </p>

              <p className="mb-0 d-flex align-items-start gap-2">
                <Clock size={14} className="mt-1 flex-shrink-0" /> Personal guidance for your next step
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <hr className="border-secondary opacity-25 my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-white-50 small gap-2">
          <span>© {new Date().getFullYear()} AimUni. Your next chapter starts here.</span>
          <span>Built for curious minds everywhere.</span>
        </div>

      </div>
    </footer>
  );
}