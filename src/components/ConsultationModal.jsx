import { useState, useEffect, useRef } from 'react';
import { AlertCircle, CheckCircle2, ArrowRight, Loader2, X } from 'lucide-react';
import './scss/ConsultationModal.scss';

const DEFAULT_FORM_DATA = {
  name: '',
  email: '',
  interest: 'not_sure',
  studyLevel: 'undergraduate',
};

const INTEREST_LABELS = {
  not_sure: 'Not sure yet',
  engineering: 'Engineering',
  business: 'Business',
  design: 'Design & Arts',
  science: 'Sciences',
};

const STUDY_LEVEL_LABELS = {
  undergraduate: 'Undergraduate',
  postgraduate: 'Postgraduate',
  phd: 'PhD / Doctorate',
  diploma: 'Diploma / Certificate',
};

const ConsultationModal = ({ isOpen = true, onClose, initialData = null }) => {
  const [formData, setFormData] = useState(() => ({
    ...DEFAULT_FORM_DATA,
    ...(initialData || {}),
  }));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);

  // Auto-focus name field on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  // Lock background scrolling and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateField = (name, value) => {
    switch (name) {
      case 'name': {
        const trimmed = (value || '').trim();
        if (!trimmed) {
          return 'Please enter your name.';
        }
        if (trimmed.length < 2) {
          return 'Name must be at least 2 characters long.';
        }
        if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
          return 'Please enter a valid name (letters and spaces only).';
        }
        return '';
      }
      case 'email': {
        const trimmed = (value || '').trim();
        if (!trimmed) {
          return 'Please enter your email address.';
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(trimmed)) {
          return 'Please enter a valid email address (e.g. you@example.com).';
        }
        return '';
      }
      case 'interest': {
        if (!value) {
          return 'Please select an area of interest.';
        }
        return '';
      }
      case 'studyLevel': {
        if (!value) {
          return 'Please select your study level.';
        }
        return '';
      }
      default:
        return '';
    }
  };

  const validateAll = (dataToValidate) => {
    const newErrors = {};
    Object.keys(DEFAULT_FORM_DATA).forEach((key) => {
      const err = validateField(key, dataToValidate[key] || '');
      if (err) {
        newErrors[key] = err;
      }
    });
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);

    // Re-validate dynamic error as user types once touched
    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldError,
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = Object.keys(DEFAULT_FORM_DATA).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validateAll(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.email) {
        emailInputRef.current?.focus();
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate consultation request submission
      await new Promise((resolve) => setTimeout(resolve, 600));
      console.log('Submitted consultation data:', formData);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting consultation form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose?.();
    }
  };

  const handleDone = () => {
    onClose?.();
  };

  return (
    <div 
      className="consultation-modal-overlay" 
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div 
        className="consultation-card shadow-sm mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button 
          type="button" 
          className="close-button" 
          onClick={onClose} 
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {isSubmitted ? (
          <div className="consultation-success-state text-center py-2">
            <div className="success-icon-wrapper mb-3">
              <CheckCircle2 size={54} className="text-success" />
            </div>
            <div className="badge-caption">Request received</div>
            <h2 className="heading-title" id="consultation-modal-title">
              Let’s get you started!
            </h2>
            <p className="subheading-text">
              Thank you, <strong>{formData.name}</strong>. An AimUni adviser will review your interest in{' '}
              <strong>{INTEREST_LABELS[formData.interest] || formData.interest}</strong> ({STUDY_LEVEL_LABELS[formData.studyLevel] || formData.studyLevel}) and reach out to{' '}
              <strong>{formData.email}</strong> shortly to schedule your consultation.
            </p>
            <button 
              type="button" 
              className="btn btn-submit w-100" 
              onClick={handleDone}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="badge-caption">A good place to start</div>
            <h2 className="heading-title" id="consultation-modal-title">
              Let’s find your way in.
            </h2>
            <p className="subheading-text">
              Share a few details and an AimUni adviser will be in touch to arrange your relaxed, no-pressure consultation.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Name input */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Your name <span className="required-star">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  className={`form-control custom-input ${touched.name && errors.name ? 'is-invalid' : ''}`}
                  id="name"
                  name="name"
                  placeholder="What should we call you?"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.name && !!errors.name}
                  aria-describedby={touched.name && errors.name ? "name-error" : undefined}
                />
                {touched.name && errors.name && (
                  <div className="field-error" id="name-error" role="alert">
                    <AlertCircle size={14} className="error-icon" />
                    <span>{errors.name}</span>
                  </div>
                )}
              </div>

              {/* Email input */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email address <span className="required-star">*</span>
                </label>
                <input
                  ref={emailInputRef}
                  type="email"
                  className={`form-control custom-input ${touched.email && errors.email ? 'is-invalid' : ''}`}
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.email && !!errors.email}
                  aria-describedby={touched.email && errors.email ? "email-error" : undefined}
                />
                {touched.email && errors.email && (
                  <div className="field-error" id="email-error" role="alert">
                    <AlertCircle size={14} className="error-icon" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              {/* Dropdowns row */}
              <div className="row g-3 mb-4">
                <div className="col-12 col-md-6">
                  <label htmlFor="interest" className="form-label">
                    I'm interested in
                  </label>
                  <select
                    className={`form-select custom-select ${touched.interest && errors.interest ? 'is-invalid' : ''}`}
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.interest && !!errors.interest}
                    aria-describedby={touched.interest && errors.interest ? "interest-error" : undefined}
                  >
                    <option value="not_sure">Not sure yet</option>
                    <option value="engineering">Engineering</option>
                    <option value="business">Business</option>
                    <option value="design">Design & Arts</option>
                    <option value="science">Sciences</option>
                  </select>
                  {touched.interest && errors.interest && (
                    <div className="field-error" id="interest-error" role="alert">
                      <AlertCircle size={14} className="error-icon" />
                      <span>{errors.interest}</span>
                    </div>
                  )}
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="studyLevel" className="form-label">
                    Study level
                  </label>
                  <select
                    className={`form-select custom-select ${touched.studyLevel && errors.studyLevel ? 'is-invalid' : ''}`}
                    id="studyLevel"
                    name="studyLevel"
                    value={formData.studyLevel}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.studyLevel && !!errors.studyLevel}
                    aria-describedby={touched.studyLevel && errors.studyLevel ? "studyLevel-error" : undefined}
                  >
                    <option value="undergraduate">Undergraduate</option>
                    <option value="postgraduate">Postgraduate</option>
                    <option value="phd">PhD / Doctorate</option>
                    <option value="diploma">Diploma / Certificate</option>
                  </select>
                  {touched.studyLevel && errors.studyLevel && (
                    <div className="field-error" id="studyLevel-error" role="alert">
                      <AlertCircle size={14} className="error-icon" />
                      <span>{errors.studyLevel}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit button */}
              <button 
                type="submit" 
                className="btn btn-submit w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="spinner-icon" />
                    <span>Requesting...</span>
                  </>
                ) : (
                  <>
                    <span>Request my consultation</span>
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ConsultationModal;
