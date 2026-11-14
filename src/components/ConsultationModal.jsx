import { useState, useEffect, useRef, useCallback } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, ArrowRight, Loader2, X } from 'lucide-react';
import { sendConsultationLead } from '../services/leadService';
import './scss/ConsultationModal.scss';

const DEFAULT_FORM_DATA = {
  name: '',
  email: '',
  countryCode: '+91',
  phone: '',
  interest: 'not_sure',
  studyLevel: 'undergraduate',
  sourceTag: 'Direct (Website)',
};

const COUNTRY_CODES = [
  {
    code: '+91',
    country: 'India',
    flag: '🇮🇳',
    placeholder: '98765 43210',
    digits: 10,
    pattern: /^[6-9]\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
  },
  {
    code: '+44',
    country: 'UK',
    flag: '🇬🇧',
    placeholder: '7911 123456',
    digits: 10,
    pattern: /^[1-9]\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit UK phone number (omit the leading 0).',
  },
  {
    code: '+1',
    country: 'USA',
    flag: '🇺🇸',
    placeholder: '202 555 0123',
    digits: 10,
    pattern: /^[2-9]\d{2}[2-9]\d{6}$/,
    errorMessage: 'Please enter a valid 10-digit US phone number with area code.',
  },
  {
    code: '+1-CA',
    dialCode: '+1',
    country: 'Canada',
    flag: '🇨🇦',
    placeholder: '416 555 0123',
    digits: 10,
    pattern: /^[2-9]\d{2}[2-9]\d{6}$/,
    errorMessage: 'Please enter a valid 10-digit Canadian phone number with area code.',
  },
  {
    code: '+61',
    country: 'Australia',
    flag: '🇦🇺',
    placeholder: '412 345 678',
    digits: 9,
    pattern: /^[2-478]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Australian phone number (omit the leading 0).',
  },
  {
    code: '+49',
    country: 'Germany',
    flag: '🇩🇪',
    placeholder: '151 23456789',
    min: 10,
    max: 11,
    pattern: /^[1-9]\d{9,10}$/,
    errorMessage: 'Please enter a valid German phone number (10 to 11 digits, omit the leading 0).',
  },
  {
    code: '+353',
    country: 'Ireland',
    flag: '🇮🇪',
    placeholder: '87 123 4567',
    digits: 9,
    pattern: /^[1-9]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Irish phone number (omit the leading 0).',
  },
  {
    code: '+33',
    country: 'France',
    flag: '🇫🇷',
    placeholder: '6 12 34 56 78',
    digits: 9,
    pattern: /^[1-9]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit French phone number (omit the leading 0).',
  },
  {
    code: '+31',
    country: 'Netherlands',
    flag: '🇳🇱',
    placeholder: '6 12345678',
    digits: 9,
    pattern: /^[1-9]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Dutch phone number (omit the leading 0).',
  },
  {
    code: '+971',
    country: 'UAE',
    flag: '🇦🇪',
    placeholder: '50 123 4567',
    digits: 9,
    pattern: /^[2-9]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit UAE phone number (e.g. 50 123 4567).',
  },
  {
    code: '+65',
    country: 'Singapore',
    flag: '🇸🇬',
    placeholder: '8123 4567',
    digits: 8,
    pattern: /^[89]\d{7}$/,
    errorMessage: 'Please enter a valid 8-digit Singapore phone number starting with 8 or 9.',
  },
  {
    code: '+64',
    country: 'New Zealand',
    flag: '🇳🇿',
    placeholder: '21 123 4567',
    min: 8,
    max: 10,
    pattern: /^[2-9]\d{7,9}$/,
    errorMessage: 'Please enter a valid New Zealand phone number (8 to 10 digits).',
  },
  {
    code: '+48',
    country: 'Poland',
    flag: '🇵🇱',
    placeholder: '512 345 678',
    digits: 9,
    pattern: /^\d{9}$/,
    errorMessage: 'Please enter a valid 9-digit Polish phone number.',
  },
  {
    code: '+420',
    country: 'Czechia',
    flag: '🇨🇿',
    placeholder: '601 123 456',
    digits: 9,
    pattern: /^\d{9}$/,
    errorMessage: 'Please enter a valid 9-digit Czech phone number.',
  },
  {
    code: '+86',
    country: 'China',
    flag: '🇨🇳',
    placeholder: '138 0013 8000',
    digits: 11,
    pattern: /^1[3-9]\d{9}$/,
    errorMessage: 'Please enter a valid 11-digit Chinese mobile number starting with 1.',
  },
  {
    code: '+234',
    country: 'Nigeria',
    flag: '🇳🇬',
    placeholder: '803 123 4567',
    digits: 10,
    pattern: /^[789]\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit Nigerian phone number (omit the leading 0).',
  },
  {
    code: '+880',
    country: 'Bangladesh',
    flag: '🇧🇩',
    placeholder: '1712 345678',
    digits: 10,
    pattern: /^1[3-9]\d{8}$/,
    errorMessage: 'Please enter a valid 10-digit Bangladeshi mobile number starting with 1.',
  },
  {
    code: '+977',
    country: 'Nepal',
    flag: '🇳🇵',
    placeholder: '9841 234567',
    digits: 10,
    pattern: /^9[78]\d{8}$/,
    errorMessage: 'Please enter a valid 10-digit Nepali mobile number starting with 98 or 97.',
  },
  {
    code: '+94',
    country: 'Sri Lanka',
    flag: '🇱🇰',
    placeholder: '77 123 4567',
    digits: 9,
    pattern: /^7[0-8]\d{7}$/,
    errorMessage: 'Please enter a valid 9-digit Sri Lankan mobile number starting with 7.',
  },
  {
    code: '+92',
    country: 'Pakistan',
    flag: '🇵🇰',
    placeholder: '300 1234567',
    digits: 10,
    pattern: /^3\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit Pakistani mobile number starting with 3.',
  },
  {
    code: '+60',
    country: 'Malaysia',
    flag: '🇲🇾',
    placeholder: '12 345 6789',
    min: 9,
    max: 10,
    pattern: /^1\d{8,9}$/,
    errorMessage: 'Please enter a valid Malaysian phone number (9 to 10 digits).',
  },
  {
    code: '+63',
    country: 'Philippines',
    flag: '🇵🇭',
    placeholder: '917 123 4567',
    digits: 10,
    pattern: /^9\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit Philippine mobile number starting with 9.',
  },
  {
    code: '+62',
    country: 'Indonesia',
    flag: '🇮🇩',
    placeholder: '812 3456 7890',
    min: 9,
    max: 12,
    pattern: /^8\d{8,11}$/,
    errorMessage: 'Please enter a valid Indonesian mobile number starting with 8 (9 to 12 digits).',
  },
  {
    code: '+84',
    country: 'Vietnam',
    flag: '🇻🇳',
    placeholder: '91 234 5678',
    digits: 9,
    pattern: /^[35789]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Vietnamese mobile number (omit the leading 0).',
  },
  {
    code: '+82',
    country: 'South Korea',
    flag: '🇰🇷',
    placeholder: '10 1234 5678',
    min: 9,
    max: 10,
    pattern: /^1[0-9]\d{7,8}$/,
    errorMessage: 'Please enter a valid South Korean phone number (9 to 10 digits).',
  },
  {
    code: '+81',
    country: 'Japan',
    flag: '🇯🇵',
    placeholder: '90 1234 5678',
    digits: 10,
    pattern: /^[789]0\d{8}$/,
    errorMessage: 'Please enter a valid 10-digit Japanese mobile number (omit the leading 0).',
  },
  {
    code: '+55',
    country: 'Brazil',
    flag: '🇧🇷',
    placeholder: '11 98765 4321',
    min: 10,
    max: 11,
    pattern: /^[1-9]{2}9?\d{8}$/,
    errorMessage: 'Please enter a valid Brazilian phone number with area code (10 to 11 digits).',
  },
  {
    code: '+52',
    country: 'Mexico',
    flag: '🇲🇽',
    placeholder: '55 1234 5678',
    digits: 10,
    pattern: /^[1-9]\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit Mexican phone number.',
  },
  {
    code: '+27',
    country: 'South Africa',
    flag: '🇿🇦',
    placeholder: '82 123 4567',
    digits: 9,
    pattern: /^[6-8]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit South African mobile number (omit the leading 0).',
  },
  {
    code: '+254',
    country: 'Kenya',
    flag: '🇰🇪',
    placeholder: '712 345678',
    digits: 9,
    pattern: /^[17]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Kenyan mobile number starting with 7 or 1.',
  },
  {
    code: '+233',
    country: 'Ghana',
    flag: '🇬🇭',
    placeholder: '24 123 4567',
    digits: 9,
    pattern: /^[25]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Ghanaian mobile number (omit the leading 0).',
  },
  {
    code: '+966',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    placeholder: '50 123 4567',
    digits: 9,
    pattern: /^5\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Saudi mobile number starting with 5.',
  },
  {
    code: '+974',
    country: 'Qatar',
    flag: '🇶🇦',
    placeholder: '5512 3456',
    digits: 8,
    pattern: /^[3567]\d{7}$/,
    errorMessage: 'Please enter a valid 8-digit Qatari mobile number starting with 3, 5, 6, or 7.',
  },
  {
    code: '+968',
    country: 'Oman',
    flag: '🇴🇲',
    placeholder: '9123 4567',
    digits: 8,
    pattern: /^[79]\d{7}$/,
    errorMessage: 'Please enter a valid 8-digit Omani mobile number starting with 7 or 9.',
  },
  {
    code: '+965',
    country: 'Kuwait',
    flag: '🇰🇼',
    placeholder: '9123 4567',
    digits: 8,
    pattern: /^[569]\d{7}$/,
    errorMessage: 'Please enter a valid 8-digit Kuwaiti mobile number starting with 5, 6, or 9.',
  },
  {
    code: '+973',
    country: 'Bahrain',
    flag: '🇧🇭',
    placeholder: '3912 3456',
    digits: 8,
    pattern: /^[36]\d{7}$/,
    errorMessage: 'Please enter a valid 8-digit Bahraini mobile number starting with 3 or 6.',
  },
  {
    code: '+39',
    country: 'Italy',
    flag: '🇮🇹',
    placeholder: '312 345 6789',
    digits: 10,
    pattern: /^3\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit Italian mobile number starting with 3.',
  },
  {
    code: '+34',
    country: 'Spain',
    flag: '🇪🇸',
    placeholder: '612 345 678',
    digits: 9,
    pattern: /^[67]\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Spanish mobile number starting with 6 or 7.',
  },
  {
    code: '+46',
    country: 'Sweden',
    flag: '🇸🇪',
    placeholder: '70 123 45 67',
    digits: 9,
    pattern: /^7\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Swedish mobile number (omit the leading 0).',
  },
  {
    code: '+41',
    country: 'Switzerland',
    flag: '🇨🇭',
    placeholder: '79 123 45 67',
    digits: 9,
    pattern: /^7\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Swiss mobile number (omit the leading 0).',
  },
  {
    code: '+43',
    country: 'Austria',
    flag: '🇦🇹',
    placeholder: '664 1234567',
    min: 10,
    max: 11,
    pattern: /^6\d{9,10}$/,
    errorMessage: 'Please enter a valid Austrian mobile number (10 to 11 digits, omit the leading 0).',
  },
  {
    code: '+32',
    country: 'Belgium',
    flag: '🇧🇪',
    placeholder: '470 12 34 56',
    digits: 9,
    pattern: /^4\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Belgian mobile number (omit the leading 0).',
  },
  {
    code: '+45',
    country: 'Denmark',
    flag: '🇩🇰',
    placeholder: '20 12 34 56',
    digits: 8,
    pattern: /^\d{8}$/,
    errorMessage: 'Please enter a valid 8-digit Danish phone number.',
  },
  {
    code: '+47',
    country: 'Norway',
    flag: '🇳🇴',
    placeholder: '412 34 567',
    digits: 8,
    pattern: /^[49]\d{7}$/,
    errorMessage: 'Please enter a valid 8-digit Norwegian mobile number starting with 4 or 9.',
  },
  {
    code: '+358',
    country: 'Finland',
    flag: '🇫🇮',
    placeholder: '40 123 4567',
    min: 9,
    max: 10,
    pattern: /^[45]\d{8,9}$/,
    errorMessage: 'Please enter a valid Finnish mobile number (9 to 10 digits, omit the leading 0).',
  },
  {
    code: '+351',
    country: 'Portugal',
    flag: '🇵🇹',
    placeholder: '912 345 678',
    digits: 9,
    pattern: /^9\d{8}$/,
    errorMessage: 'Please enter a valid 9-digit Portuguese mobile number starting with 9.',
  },
  {
    code: '+30',
    country: 'Greece',
    flag: '🇬🇷',
    placeholder: '691 234 5678',
    digits: 10,
    pattern: /^69\d{8}$/,
    errorMessage: 'Please enter a valid 10-digit Greek mobile number starting with 69.',
  },
  {
    code: '+36',
    country: 'Hungary',
    flag: '🇭🇺',
    placeholder: '20 123 4567',
    digits: 9,
    pattern: /^(20|30|70)\d{7}$/,
    errorMessage: 'Please enter a valid 9-digit Hungarian mobile number (e.g. 20, 30, or 70).',
  },
  {
    code: '+90',
    country: 'Turkey',
    flag: '🇹🇷',
    placeholder: '532 123 4567',
    digits: 10,
    pattern: /^5\d{9}$/,
    errorMessage: 'Please enter a valid 10-digit Turkish mobile number starting with 5 (omit the leading 0).',
  },
  {
    code: '+20',
    country: 'Egypt',
    flag: '🇪🇬',
    placeholder: '10 1234 5678',
    digits: 10,
    pattern: /^1[0125]\d{8}$/,
    errorMessage: 'Please enter a valid 10-digit Egyptian mobile number starting with 10, 11, 12, or 15.',
  },
];

const COUNTRY_CONFIG_MAP = COUNTRY_CODES.reduce((acc, item) => {
  acc[item.code] = item;
  if (item.dialCode) {
    acc[item.dialCode] = item;
  }
  return acc;
}, {});

const getCountryConfig = (code) => {
  return COUNTRY_CONFIG_MAP[code] || COUNTRY_CONFIG_MAP[(code || '').split('-')[0]] || null;
};

const validatePhone = (phone, countryCode = '+91') => {
  const trimmed = (phone || '').trim();
  if (!trimmed) {
    return 'Please enter your mobile number.';
  }

  // Remove common separators (spaces, dashes, parentheses, dots)
  let cleanNumber = trimmed.replace(/[\s\-().]/g, '');

  // Strip international dial prefix if user typed it with +
  if (cleanNumber.startsWith('+')) {
    const rawDial = (countryCode || '').replace('-CA', '');
    if (cleanNumber.startsWith(rawDial)) {
      cleanNumber = cleanNumber.slice(rawDial.length);
    } else {
      cleanNumber = cleanNumber.replace(/^\+\d{1,4}/, '');
    }
  }

  // Check if non-digits remain
  if (!/^\d+$/.test(cleanNumber)) {
    return 'Please enter numbers only.';
  }

  // Check if user typed leading 0 (trunk code)
  if (cleanNumber.startsWith('0')) {
    return "Please omit the leading '0' when entering your mobile number with a country code.";
  }

  const config = getCountryConfig(countryCode);
  if (config) {
    if (config.digits && cleanNumber.length !== config.digits) {
      return config.errorMessage;
    }
    if (config.min && config.max && (cleanNumber.length < config.min || cleanNumber.length > config.max)) {
      return config.errorMessage;
    }
    if (config.pattern && !config.pattern.test(cleanNumber)) {
      return config.errorMessage;
    }
    return '';
  }

  // Generic international fallback (E.164 standard: 6 to 15 digits)
  if (cleanNumber.length < 6 || cleanNumber.length > 15) {
    return 'Please enter a valid mobile number (6 to 15 digits).';
  }

  return '';
};

const INTEREST_OPTIONS = [
  { value: 'not_sure', label: 'Not sure yet' },
  { value: 'mba', label: 'Master of Business Administration (MBA)' },
  { value: 'msc_computer_science', label: 'MSc Computer Science' },
  { value: 'msc_data_science', label: 'MSc Data Science' },
  { value: 'law', label: 'Law' },
  { value: 'msc_artificial_intelligence', label: 'MSc Artificial Intelligence' },
  { value: 'msc_international_business', label: 'MSc International Business' },
  { value: 'msc_supply_chain_management', label: 'MSc Supply Chain Management' },
  { value: 'msc_business_analytics', label: 'MSc Business Analytics' },
  { value: 'msc_finance', label: 'MSc Finance' },
  { value: 'msc_project_management', label: 'MSc Project Management' },
  { value: 'msc_mechanical_engineering', label: 'MSc Mechanical Engineering' },
  { value: 'msc_cybersecurity', label: 'MSc Cybersecurity' },
  { value: 'msc_logistics_transportation', label: 'MSc Logistics and Transportation Management' },
  { value: 'msc_digital_marketing', label: 'MSc Digital Marketing' },
  { value: 'msc_international_relations', label: 'MSc International Relations' },
  { value: 'msc_renewable_energy', label: 'MSc Renewable Energy Engineering' },
];

const INTEREST_LABELS = {
  not_sure: 'Not sure yet',
  mba: 'Master of Business Administration (MBA)',
  msc_computer_science: 'MSc Computer Science',
  msc_data_science: 'MSc Data Science',
  law: 'Law',
  msc_artificial_intelligence: 'MSc Artificial Intelligence',
  msc_international_business: 'MSc International Business',
  msc_supply_chain_management: 'MSc Supply Chain Management',
  msc_business_analytics: 'MSc Business Analytics',
  msc_finance: 'MSc Finance',
  msc_project_management: 'MSc Project Management',
  msc_mechanical_engineering: 'MSc Mechanical Engineering',
  msc_cybersecurity: 'MSc Cybersecurity',
  msc_logistics_transportation: 'MSc Logistics and Transportation Management',
  msc_digital_marketing: 'MSc Digital Marketing',
  msc_international_relations: 'MSc International Relations',
  msc_renewable_energy: 'MSc Renewable Energy Engineering',
  // Legacy aliases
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
  const [submitError, setSubmitError] = useState(null);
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

  const validateField = (name, value, allData = formData) => {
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
        return validatePhone(value, allData?.countryCode || formData.countryCode);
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
      const err = validateField(key, dataToValidate[key] || '', dataToValidate);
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
    if (submitError) setSubmitError(null);

    // If countryCode changes, dynamically re-validate phone if touched
    if (name === 'countryCode') {
      if (touched.phone && formData.phone) {
        const phoneError = validatePhone(formData.phone, value);
        setErrors((prev) => ({
          ...prev,
          phone: phoneError,
        }));
      }
    } else if (touched[name]) {
      const fieldError = validateField(name, value, updatedData);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldError,
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value, formData);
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
    setSubmitError(null);

    try {
      const cleanPhone = (formData.phone || '').trim().replace(/[\s\-().]/g, '');
      const dialCode = (formData.countryCode || '+91').split('-')[0];
      const sourceTag = formData.sourceTag || initialData?.sourceTag || 'Direct (Website)';
      await sendConsultationLead({
        ...formData,
        countryCode: dialCode,
        phone: cleanPhone,
        sourceTag,
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting consultation form:', error);
      setSubmitError(
        'Unable to send your consultation request right now. Please check your connection or email us directly at infoaimuni@gmail.com.'
      );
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
          disabled={isSubmitting}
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
              <strong>{formData.email}</strong> and <strong>{(formData.countryCode || '+91').split('-')[0]} {formData.phone}</strong> shortly to schedule your consultation.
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
              <input type="hidden" name="sourceTag" value={formData.sourceTag || ''} />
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
                  disabled={isSubmitting}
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
                  disabled={isSubmitting}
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
                <div className={`phone-input-group ${isSubmitting ? 'is-disabled' : ''} ${touched.phone && errors.phone ? 'is-invalid' : ''}`}>
                  <select
                    className="form-select country-code-select"
                    id="countryCode"
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-label="Country calling code"
                  >
                    {COUNTRY_CODES.map((item) => (
                      <option key={`${item.code}-${item.country}`} value={item.code}>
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
                    placeholder={getCountryConfig(formData.countryCode)?.placeholder || '98765 43210'}
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isSubmitting}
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
                    disabled={isSubmitting}
                    aria-invalid={touched.interest && !!errors.interest}
                    aria-describedby={touched.interest && errors.interest ? "interest-error" : undefined}
                  >
                    {INTEREST_OPTIONS.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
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
                    disabled={isSubmitting}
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

              {/* Submit Error Banner */}
              {submitError && (
                <div className="submit-error-banner d-flex align-items-center gap-2 mb-3" role="alert">
                  <AlertCircle size={16} className="error-icon flex-shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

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
