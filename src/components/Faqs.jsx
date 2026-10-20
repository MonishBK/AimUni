import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './scss/Faqs.scss';

const faqsData = [
  {
    id: 'faq-1',
    question: 'When should I start planning?',
    answer: 'The earlier the better, especially for competitive courses and scholarship deadlines. For most September intakes, we recommend starting 9–12 months ahead. If your deadline is closer, talk to us anyway — we will give you an honest route forward.'
  },
  {
    id: 'faq-2',
    question: 'How do I know which country is right for me?',
    answer: 'We weigh factors like your budget, post-study work goals, lifestyle preferences, and career field to match you with countries where you will thrive.'
  },
  {
    id: 'faq-3',
    question: 'Can you help with scholarships and funding?',
    answer: 'Yes! We highlight merit and need-based scholarships, help prepare financial documents, and outline practical budgeting for living expenses.'
  },
  {
    id: 'faq-4',
    question: 'Do you support students after they are admitted?',
    answer: 'Absolutely. We assist with visa applications, accommodation booking, pre-departure briefings, and arrival checklists.'
  },
  {
    id: 'faq-5',
    question: 'What happens in the first consultation?',
    answer: 'It is an informal 30-minute conversation to learn about your goals, review your academic profile, and lay out an initial action plan.'
  },
  {
    id: 'faq-6',
    question: 'Why do I need IELTS to study abroad?',
    answer: 'English proficiency tests like IELTS ensure universities and visa authorities that you can comfortably communicate and complete coursework.'
  },
  {
    id: 'faq-7',
    question: 'Can I study abroad without IELTS?',
    answer: 'In certain universities and countries, IELTS can be waived if your medium of instruction was English or through university-specific interviews.'
  },
  {
    id: 'faq-8',
    question: 'How much money should I plan for?',
    answer: 'Costs vary widely by destination and degree type. During our initial session, we provide transparent breakdowns of tuition, proof of funds, and living costs.'
  }
];

export default function Faqs() {
  const [openId, setOpenId] = useState('faq-1'); // Open first item by default

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="faqs-section py-md-6">
      <div className="container py-4 max-width-wrap mx-auto">
        <div className="row gx-5 gy-5">
          
          {/* Left Column: Heading */}
          <div className="col-lg-5 reveal-on-scroll">
            <span className="eyebrow-tag text-uppercase fw-bold d-block mb-3">
              Questions welcome
            </span>

            <h2 className="section-title fw-bold text-navy lh-1 mb-4">
              No question <br />
              <em className="green-text fst-italic">is too early.</em>
            </h2>

            <p className="description-text text-secondary pe-lg-3">
              The best plan starts with the question you are carrying around. Here are a few we hear often.
            </p>
          </div>

          {/* Right Column: Custom Accordion FAQs */}
          <div className="col-lg-7 reveal-on-scroll">
            <div className="faq-list border-top border-bottom">
              {faqsData.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="faq-item border-bottom">
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      className="faq-button w-100 py-3 text-start d-flex align-items-center justify-content-between border-0 bg-transparent"
                      aria-expanded={isOpen}
                    >
                      <span className="faq-question fw-semibold text-navy pe-3">
                        {faq.question}
                      </span>
                      <span className="faq-icon text-coral flex-shrink-0">
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </span>
                    </button>

                    <div className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
                      <p className="faq-answer text-secondary pb-3 mb-0">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}