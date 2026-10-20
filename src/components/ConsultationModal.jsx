import { useState, useEffect, useRef, useCallback } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, ArrowRight, Loader2, X } from 'lucide-react';
import './scss/ConsultationModal.scss';

const DEFAULT_FORM_DATA = {
  name: '',
  email: '',
  countryCode: '+91',
  phone: '',
  interest: 'not_sure',
  studyLevel: 'undergraduate',
};

const COUNTRY_CODES = [
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
  { code: '+1', country: 'USA', flag: '🇺🇸' },
  { code: '+1-CA', dialCode: '+1', country: 'Canada', flag: '🇨🇦' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+353', country: 'Ireland', flag: '🇮🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿' },
  { code: '+48', country: 'Poland', flag: '🇵🇱' },
  { code: '+420', country: 'Czechia', flag: '🇨🇿' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+234', country: 'Nigeria', flag: '🇳🇬' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
  { code: '+977', country: 'Nepal', flag: '🇳🇵' },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
  { code: '+63', country: 'Philippines', flag: '🇵🇭' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
  { code: '+84', country: 'Vietnam', flag: '🇻🇳' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪' },
  { code: '+233', country: 'Ghana', flag: '🇬🇭' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+974', country: 'Qatar', flag: '🇶🇦' },
  { code: '+968', country: 'Oman', flag: '🇴🇲' },
  { code: '+965', country: 'Kuwait', flag: '🇰🇼' },
  { code: '+973', country: 'Bahrain', flag: '🇧🇭' },
  { code: '+39', country: 'Italy', flag: '🇮🇹' },
  { code: '+34', country: 'Spain', flag: '🇪🇸' },
  { code: '+46', country: 'Sweden', flag: '🇸🇪' },
  { code: '+41', country: 'Switzerland', flag: '🇨🇭' },
  { code: '+43', country: 'Austria', flag: '🇦🇹' },
  { code: '+32', country: 'Belgium', flag: '🇧🇪' },
  { code: '+45', country: 'Denmark', flag: '🇩🇰' },
  { code: '+47', country: 'Norway', flag: '🇳🇴' },
  { code: '+358', country: 'Finland', flag: '🇫🇮' },
  { code: '+351', country: 'Portugal', flag: '🇵🇹' },
  { code: '+30', country: 'Greece', flag: '🇬🇷' },
  { code: '+36', country: 'Hungary', flag: '🇭🇺' },
  { code: '+90', country: 'Turkey', flag: '🇹🇷' },
  { code: '+20', country: 'Egypt', flag: '🇪🇬' },
];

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
  const [showDiscardWarning, setShowDiscardWarning] = useState(false);

  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const handleRequestCloseRef = useRef(null);
  const showDiscardWarningRef = useRef(false);

  // Keep warning visibility in sync with ref for event listeners
  useEffect(() => {
    showDiscardWarningRef.current = showDiscardWarning;
  }, [showDiscardWarning]);

  // Check if user has entered any unsubmitted changes
  const isFormDirty = useCallback(() => {
    if (isSubmitted) return false;
    const initial = initialData || {};
    const initialInterest = initial.interest || DEFAULT_FORM_DATA.interest;
    const initialStudyLevel = initial.studyLevel || DEFAULT_FORM_DATA.studyLevel;
    const initialCountryCode = initial.countryCode || DEFAULT_FORM_DATA.countryCode;
    const initialName = (initial.name || '').trim();
    const initialEmail = (initial.email || '').trim();
    const initialPhone = (initial.phone || '').trim();

    const currentName = (formData.name || '').trim();
    const currentEmail = (formData.email || '').trim();
    const currentPhone = (formData.phone || '').trim();
    const currentCountryCode = formData.countryCode;
    const currentInterest = formData.interest;
    const currentStudyLevel = formData.studyLevel;

    return (
      currentName !== initialName ||
      currentEmail !== initialEmail ||
      currentPhone !== initialPhone ||
      currentCountryCode !== initialCountryCode ||
      currentInterest !== initialInterest ||
      currentStudyLevel !== initialStudyLevel
    );
  }, [formData, isSubmitted, initialData]);

  const handleRequestClose = useCallback(() => {
    if (!isSubmitted && isFormDirty()) {
      setShowDiscardWarning(true);
      return;
    }
    onClose?.();
  }, [isSubmitted, isFormDirty, onClose]);

  const handleKeepEditing = () => {
    setShowDiscardWarning(false);
  };

  const handleConfirmDiscard = () => {
    setShowDiscardWarning(false);
    onClose?.();
  };

  useEffect(() => {
    handleRequestCloseRef.current = handleRequestClose;
  }, [handleRequestClose]);

  // Auto-focus name field on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  // Browser reload / tab close warning if form is dirty
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!isSubmitted && isFormDirty()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isSubmitted, isFormDirty]);

  // Lock background scrolling and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showDiscardWarningRef.current) {
          setShowDiscardWarning(false);
        } else {
          handleRequestCloseRef.current?.();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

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
      case 'phone': {
        const trimmed = (value || '').trim();
        if (!trimmed) {
          return 'Please enter your mobile number.';
        }
        const cleanNumber = trimmed.replace(/[\s\-()]/g, '');
        if (!/^\d+$/.test(cleanNumber)) {
          return 'Please enter numbers only.';
        }
        if (cleanNumber.length < 6 || cleanNumber.length > 15) {
          return 'Please enter a valid mobile number (6 to 15 digits).';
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
      } else if (validationErrors.phone) {
        phoneInputRef.current?.focus();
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

  const handleDone = () => {
    onClose?.();
  };

  return (
    <div 
      className="consultation-modal-overlay" 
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
          onClick={handleRequestClose} 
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
              <strong>{formData.email}</strong> and <strong>{formData.countryCode} {formData.phone}</strong> shortly to schedule your consultation.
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

              {/* Mobile number with Country Code input */}
              <div className="mb-3">
                <label htmlFor="phone" className="form-label">
                  Mobile number <span className="required-star">*</span>
                </label>
                <div className={`phone-input-group ${touched.phone && errors.phone ? 'is-invalid' : ''}`}>
                  <select
                    className="form-select country-code-select"
                    id="countryCode"
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    aria-label="Country calling code"
                  >
                    {COUNTRY_CODES.map((item) => (
                      <option key={`${item.code}-${item.country}`} value={item.dialCode || item.code}>
                        {item.flag} {item.country} ({item.dialCode || item.code})
                      </option>
                    ))}
                  </select>
                  <input
                    ref={phoneInputRef}
                    type="tel"
                    inputMode="tel"
                    className={`form-control phone-number-input ${touched.phone && errors.phone ? 'is-invalid' : ''}`}
                    id="phone"
                    name="phone"
                    placeholder="98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.phone && !!errors.phone}
                    aria-describedby={touched.phone && errors.phone ? "phone-error" : undefined}
                  />
                </div>
                {touched.phone && errors.phone && (
                  <div className="field-error" id="phone-error" role="alert">
                    <AlertCircle size={14} className="error-icon" />
                    <span>{errors.phone}</span>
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

      {/* Warning Confirmation Modal */}
      {showDiscardWarning && (
        <div 
          className="discard-warning-backdrop"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="discard-warning-title"
          aria-describedby="discard-warning-desc"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="discard-warning-card text-center shadow-lg">
            <div className="warning-icon-wrapper mb-3">
              <AlertTriangle size={30} className="warning-icon" />
            </div>

            <h3 id="discard-warning-title" className="warning-title">
              Unsaved changes
            </h3>

            <p id="discard-warning-desc" className="warning-desc">
              Your consultation request has not been submitted yet. If you close now, your entered details will be lost.
            </p>

            <div className="warning-actions d-flex flex-column flex-sm-row gap-2 justify-content-center">
              <button 
                type="button" 
                className="btn btn-keep-editing"
                onClick={handleKeepEditing}
              >
                Keep editing
              </button>
              <button 
                type="button" 
                className="btn btn-discard-close"
                onClick={handleConfirmDiscard}
              >
                Discard & close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultationModal;
