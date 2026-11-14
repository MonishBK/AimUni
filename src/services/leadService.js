/**
 * Lead Notification Service
 * Sends consultation inquiries to the AimUni admissions team email
 * using the transactional email API.
 */

// Safe environment access (works in Vite, testing environments, and SSR)
const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};

// Configuration with sensible defaults matching Platform Services API
const EMAIL_API_URL =
  env.VITE_EMAIL_API_URL;
const EMAIL_API_KEY =
  env.VITE_EMAIL_API_KEY;
const LEAD_RECIPIENT_EMAIL =
  env.VITE_LEAD_RECIPIENT_EMAIL;
const SENDER_NAME =
  env.VITE_EMAIL_SENDER_NAME;

export const INTEREST_LABELS = {
  not_sure: 'Not sure yet',
  engineering: 'Engineering',
  business: 'Business',
  design: 'Design & Arts',
  science: 'Sciences',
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
};

export const STUDY_LEVEL_LABELS = {
  undergraduate: 'Undergraduate',
  postgraduate: 'Postgraduate',
  phd: 'PhD / Doctorate',
  diploma: 'Diploma / Certificate',
};

/**
 * Strips formatting characters from phone numbers for tel: and wa.me links
 */
const cleanPhoneNumber = (countryCode, phone) => {
  const code = (countryCode || '').split('-')[0];
  const combined = `${code}${phone || ''}`;
  return combined.replace(/[^\d+]/g, '');
};

const cleanDigitsOnly = (countryCode, phone) => {
  const code = (countryCode || '').split('-')[0];
  const combined = `${code}${phone || ''}`;
  return combined.replace(/\D/g, '');
};

/**
 * Builds the professional HTML email template designed to avoid spam filters.
 * Features:
 * - 100% inline styles compatible with Gmail, Outlook, Apple Mail, and Yahoo
 * - Table-based responsive layout with high text-to-code ratio
 * - Preheader preview text for inbox display
 * - Full lead details with direct action buttons (Email & WhatsApp)
 * - Anti-spam footer with clear sender identification
 */
export const buildLeadEmailHtml = (lead) => {
  const interestText = INTEREST_LABELS[lead.interest] || lead.interest || 'Not specified';
  const studyLevelText = STUDY_LEVEL_LABELS[lead.studyLevel] || lead.studyLevel || 'Not specified';
  const sourceTagText = lead.sourceTag || 'AimUni Website (Consultation Modal)';
  const dialCode = (lead.countryCode || '+91').split('-')[0];
  const fullPhone = `${dialCode} ${lead.phone || ''}`.trim();
  const telHref = cleanPhoneNumber(lead.countryCode, lead.phone);
  const waDigits = cleanDigitsOnly(lead.countryCode, lead.phone);
  const whatsappUrl = waDigits ? `https://wa.me/${waDigits}` : null;

  const submittedAt = new Date().toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Consultation Lead - AimUni</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased;">
  <!-- Preheader text (visible in email inbox previews) -->
  <div style="display: none; font-size: 1px; color: #f1f5f9; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
    New consultation request from ${lead.name} [via ${sourceTagText}] (${studyLevelText} in ${interestText}). Contact: ${fullPhone}
  </div>

  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 28px 12px;">
    <tr>
      <td align="center">
        <!-- Main Container (600px max) -->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);">
          
          <!-- Header Bar -->
          <tr>
            <td style="background-color: #1d2b44; padding: 32px 32px 28px 32px; text-align: left; border-bottom: 4px solid #e85f4b;">
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: #f7d391; margin-bottom: 8px;">
                      AimUni • Study Abroad Advisory
                    </span>
                    <h1 style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: 24px; font-weight: 700; color: #ffffff; line-height: 1.25;">
                      New Consultation Lead
                    </h1>
                    <p style="margin: 6px 0 0 0; font-size: 13px; color: #cbd5e1; line-height: 1.45;">
                      A prospective student submitted an inquiry via the AimUni consultation modal.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Summary Ribbon -->
          <tr>
            <td style="padding: 16px 32px; background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-size: 13px; color: #475569; line-height: 1.5;">
                    <strong style="color: #0f172a;">Student:</strong> ${lead.name}
                    <span style="display: inline-block; margin: 0 8px; color: #cbd5e1;">•</span>
                    <strong style="color: #0f172a;">Source:</strong> <span style="display: inline-block; padding: 2px 8px; background-color: #eff6ff; color: #1e40af; border-radius: 999px; font-weight: 700; font-size: 11px; border: 1px solid #dbeafe;">${sourceTagText}</span>
                    <span style="display: inline-block; margin: 0 8px; color: #cbd5e1;">•</span>
                    <strong style="color: #0f172a;">Level:</strong> ${studyLevelText}
                    <span style="display: inline-block; margin: 0 8px; color: #cbd5e1;">•</span>
                    <strong style="color: #0f172a;">Field:</strong> ${interestText}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Lead Details Table -->
          <tr>
            <td style="padding: 28px 32px 20px 32px;">
              <h2 style="margin: 0 0 16px 0; font-size: 13px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #64748b;">
                Applicant Details
              </h2>

              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; border-spacing: 0; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                <!-- Full Name -->
                <tr style="background-color: #ffffff;">
                  <td width="36%" style="padding: 14px 18px; font-size: 13px; font-weight: 600; color: #64748b; border-bottom: 1px solid #e2e8f0;">
                    Full Name
                  </td>
                  <td width="64%" style="padding: 14px 18px; font-size: 14px; font-weight: 700; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                    ${lead.name}
                  </td>
                </tr>

                <!-- Email Address -->
                <tr style="background-color: #f8fafc;">
                  <td style="padding: 14px 18px; font-size: 13px; font-weight: 600; color: #64748b; border-bottom: 1px solid #e2e8f0;">
                    Email Address
                  </td>
                  <td style="padding: 14px 18px; font-size: 14px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                    <a href="mailto:${lead.email}?subject=Your%20AimUni%20Consultation%20Request" style="color: #e85f4b; text-decoration: none; font-weight: 600;">
                      ${lead.email}
                    </a>
                  </td>
                </tr>

                <!-- Mobile Number -->
                <tr style="background-color: #ffffff;">
                  <td style="padding: 14px 18px; font-size: 13px; font-weight: 600; color: #64748b; border-bottom: 1px solid #e2e8f0;">
                    Mobile Number
                  </td>
                  <td style="padding: 14px 18px; font-size: 14px; font-weight: 600; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                    <a href="tel:${telHref}" style="color: #0f172a; text-decoration: none;">
                      ${fullPhone}
                    </a>
                    ${
                      whatsappUrl
                        ? `<span style="display: inline-block; margin-left: 8px;">
                            <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 2px 8px; background-color: #dcfce7; color: #166534; font-size: 11px; font-weight: 700; border-radius: 999px; text-decoration: none;">
                              WhatsApp ↗
                            </a>
                          </span>`
                        : ''
                    }
                  </td>
                </tr>

                <!-- Field of Interest -->
                <tr style="background-color: #f8fafc;">
                  <td style="padding: 14px 18px; font-size: 13px; font-weight: 600; color: #64748b; border-bottom: 1px solid #e2e8f0;">
                    Area of Interest
                  </td>
                  <td style="padding: 14px 18px; font-size: 14px; font-weight: 600; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                    ${interestText}
                  </td>
                </tr>

                <!-- Study Level -->
                <tr style="background-color: #ffffff;">
                  <td style="padding: 14px 18px; font-size: 13px; font-weight: 600; color: #64748b; border-bottom: 1px solid #e2e8f0;">
                    Study Level
                  </td>
                  <td style="padding: 14px 18px; font-size: 14px; font-weight: 600; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                    ${studyLevelText}
                  </td>
                </tr>

                <!-- Trigger Source / Button Tag -->
                <tr style="background-color: #f8fafc;">
                  <td style="padding: 14px 18px; font-size: 13px; font-weight: 600; color: #64748b; border-bottom: 1px solid #e2e8f0;">
                    Inquiry Source
                  </td>
                  <td style="padding: 14px 18px; font-size: 14px; font-weight: 600; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                    <span style="display: inline-block; padding: 3px 10px; background-color: #eff6ff; color: #1e40af; border-radius: 999px; font-size: 12px; font-weight: 700; border: 1px solid #bfdbfe;">
                      ${sourceTagText}
                    </span>
                  </td>
                </tr>

                <!-- Submission Time -->
                <tr style="background-color: #ffffff;">
                  <td style="padding: 14px 18px; font-size: 13px; font-weight: 600; color: #64748b;">
                    Submission Time
                  </td>
                  <td style="padding: 14px 18px; font-size: 13px; color: #475569;">
                    ${submittedAt}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Quick Action Buttons -->
          <tr>
            <td style="padding: 4px 32px 32px 32px;">
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                      <tr>
                        <!-- Email Button -->
                        <td align="center" style="border-radius: 999px; background-color: #1d2b44; padding: 0 4px;">
                          <a href="mailto:${lead.email}?subject=Your%20AimUni%20Consultation%20Request" style="display: inline-block; padding: 12px 24px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none; border-radius: 999px;">
                            ✉ Reply via Email
                          </a>
                        </td>

                        ${
                          whatsappUrl
                            ? `<!-- WhatsApp Button -->
                        <td align="center" style="padding-left: 12px;">
                          <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 12px 22px; font-size: 13px; font-weight: 700; color: #166534; background-color: #dcfce7; border: 1px solid #86efac; text-decoration: none; border-radius: 999px;">
                            💬 Open WhatsApp
                          </a>
                        </td>`
                            : ''
                        }
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 24px 32px; border-top: 1px solid #e2e8f0; text-align: center;">
              <p style="margin: 0 0 6px 0; font-size: 13px; font-weight: 700; color: #475569; letter-spacing: 0.02em;">
                AimUni Study Abroad Advisory
              </p>
              <p style="margin: 0 0 10px 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
                Bangalore, India • Personalized guidance for global education<br>
                <a href="mailto:infoaimuni@gmail.com" style="color: #64748b; text-decoration: none;">infoaimuni@gmail.com</a>
              </p>
              <p style="margin: 0; font-size: 11px; color: #94a3b8; line-height: 1.4;">
                This automated notification was generated from the consultation modal on aimuni.com.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

/**
 * Builds clean plain-text counterpart for spam filter compliance and text clients.
 */
export const buildLeadEmailText = (lead) => {
  const interestText = INTEREST_LABELS[lead.interest] || lead.interest || 'Not specified';
  const studyLevelText = STUDY_LEVEL_LABELS[lead.studyLevel] || lead.studyLevel || 'Not specified';
  const sourceTagText = lead.sourceTag || 'AimUni Website (Consultation Modal)';
  const dialCode = (lead.countryCode || '+91').split('-')[0];
  const fullPhone = `${dialCode} ${lead.phone || ''}`.trim();
  const telHref = cleanPhoneNumber(lead.countryCode, lead.phone);
  const waDigits = cleanDigitsOnly(lead.countryCode, lead.phone);
  const whatsappUrl = waDigits ? `https://wa.me/${waDigits}` : 'N/A';

  const submittedAt = new Date().toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });

  return `======================================================
AimUni • New Consultation Lead
======================================================

A new student has requested a consultation on AimUni.

STUDENT DETAILS:
------------------------------------------------------
• Full Name:        ${lead.name}
• Email Address:    ${lead.email}
• Mobile Number:    ${fullPhone}
• Area of Interest: ${interestText}
• Study Level:      ${studyLevelText}
• Inquiry Source:   ${sourceTagText}
• Submitted At:     ${submittedAt}

QUICK ACTIONS:
------------------------------------------------------
• Reply by Email:   mailto:${lead.email}?subject=Your%20AimUni%20Consultation%20Request
• Chat on WhatsApp: ${whatsappUrl}
• Call Direct:      tel:${telHref}

--
AimUni Study Abroad Advisory
infoaimuni@gmail.com
This automated message was sent from aimuni.com.
`;
};

/**
 * Sends consultation lead details to the admissions email via the mail API.
 *
 * @param {Object} lead
 * @param {string} lead.name - Student's full name
 * @param {string} lead.email - Student's email
 * @param {string} lead.countryCode - International calling code (e.g. +91)
 * @param {string} lead.phone - Student's phone number
 * @param {string} lead.interest - Area of interest key
 * @param {string} lead.studyLevel - Study level key
 * @param {string} [lead.sourceTag] - Label/tag of the button or card that triggered the form
 * @returns {Promise<Object>} API response
 */
export async function sendConsultationLead(lead) {
  const interestText = INTEREST_LABELS[lead.interest] || lead.interest || 'General Inquiry';
  const studyLevelText = STUDY_LEVEL_LABELS[lead.studyLevel] || lead.studyLevel || '';
  const levelPart = studyLevelText ? ` • ${studyLevelText}` : '';
  const sourcePart = lead.sourceTag ? ` [${lead.sourceTag}]` : '';
  const subject = `New Lead: ${lead.name}${levelPart} (${interestText})${sourcePart}`;

  const html = buildLeadEmailHtml(lead);
  const text = buildLeadEmailText(lead);

  const payload = {
    to: LEAD_RECIPIENT_EMAIL,
    subject,
    senderName: SENDER_NAME,
    html,
    text,
  };

  const response = await fetch(EMAIL_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': EMAIL_API_KEY,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '');
    throw new Error(
      `Email API request failed with status ${response.status}: ${errorBody || response.statusText}`
    );
  }

  const responseData = await response.json().catch(() => ({ success: true }));
  return responseData;
}
