import SimpleRegistration, { type FormConfig } from './SimpleRegistration'

const AMBASSADOR: FormConfig = {
  type: 'ambassador', eyebrow: 'Become an Ambassador', pageTitle: 'Apply as an Ambassador',
  title: 'Ambassador application',
  lead: 'Ambassadors and representatives support outreach, engagement and coordination in their country. Tell us a little about you.',
  submitLabel: 'Submit Application', adultOnly: true,
  successTitle: 'Thank you for applying',
  successBody: 'We have received your application. The team will review it and contact you. Submitting does not guarantee an appointment.',
  note: 'Applications are reviewed by the FAA team. Appointments are announced only after verification.',
  fields: [
    { key: 'full_name', column: 'full_name', label: 'Full name', type: 'text', required: true },
    { key: 'email', column: 'email', label: 'Email address', type: 'email', required: true },
    { key: 'phone', column: 'phone', label: 'Phone number', type: 'tel' },
    { key: 'where', label: 'Location', type: 'country-area', required: true },
    { key: 'organisation', column: 'organisation', label: 'Organisation or institution you are affiliated with', type: 'text' },
    { key: 'motivation', label: 'Why would you like to be an FAA ambassador?', type: 'textarea', required: true },
    { key: 'experience', label: 'Relevant experience', hint: 'For example community work, education, finance, leadership or outreach.', type: 'textarea' },
    { key: 'reach', label: 'Which communities, institutions or groups could you help reach?', type: 'textarea' },
    { key: 'availability', label: 'How much time could you give?', type: 'radio', required: true, options: ['A few hours a month', 'About an hour a week', 'Occasionally, for events'] },
    { key: 'link', label: 'Website or professional profile link', type: 'text' },
  ],
}

const VOLUNTEER: FormConfig = {
  type: 'volunteer', eyebrow: 'Become a Volunteer', pageTitle: 'Become a Volunteer',
  title: 'Volunteer application',
  lead: 'Help plan and run financial awareness activities in your community. Choose the ways you would like to help.',
  submitLabel: 'Become a Volunteer', adultOnly: true,
  successTitle: 'Thank you for offering to help',
  successBody: 'We have received your details and will contact you when there is a volunteer opportunity that matches.',
  fields: [
    { key: 'full_name', column: 'full_name', label: 'Full name', type: 'text', required: true },
    { key: 'email', column: 'email', label: 'Email address', type: 'email', required: true },
    { key: 'phone', column: 'phone', label: 'Phone number', type: 'tel' },
    { key: 'where', label: 'Location', type: 'country-area', required: true },
    { key: 'ways', label: 'How would you like to help?', hint: 'Select all that apply.', type: 'checkbox', required: true, options: ['Organising events', 'Facilitating workshops', 'Community outreach', 'Social media and communications', 'Translation', 'Research and data', 'Mentoring', 'Technical support'] },
    { key: 'mode', label: 'Where would you prefer to help?', type: 'radio', required: true, options: ['In person', 'Online', 'Either'] },
    { key: 'availability', label: 'What days and times suit you?', type: 'textarea' },
    { key: 'skills', label: 'Anything else we should know about your skills or experience?', type: 'textarea' },
  ],
}

const PARTNER: FormConfig = {
  type: 'partner', eyebrow: 'Become a Partner', pageTitle: 'Partner With Us',
  title: 'Institutional interest',
  lead: 'Tell us about your organisation and how you would like to collaborate with FAA, TFAF and CFLE Africa. This is an enquiry, not a commitment.',
  submitLabel: 'Partner With Us',
  successTitle: 'Thank you for your interest',
  successBody: 'We have received your enquiry. A member of the team will contact you to explore how we might work together.',
  fields: [
    { key: 'organisation', column: 'organisation', label: 'Organisation name', type: 'text', required: true },
    { key: 'org_type', label: 'Type of organisation', type: 'select', required: true, options: ['Financial institution', 'Education institution', 'NGO or civil society', 'Government agency', 'Company or corporate', 'Faith-based or community group', 'Media', 'Other'] },
    { key: 'full_name', column: 'full_name', label: 'Contact person', type: 'text', required: true },
    { key: 'role', label: 'Role or title', type: 'text' },
    { key: 'email', column: 'email', label: 'Email address', type: 'email', required: true },
    { key: 'phone', column: 'phone', label: 'Phone number', type: 'tel' },
    { key: 'country', label: 'Country of interest', type: 'country', required: true },
    { key: 'website', label: 'Website', type: 'text' },
    { key: 'interests', label: 'How would you like to collaborate?', hint: 'Select all that apply.', type: 'checkbox', required: true, options: ['Programme delivery', 'Funding or sponsorship', 'Content and expertise', 'Venue or community access', 'Research', 'Technology', 'Other'] },
    { key: 'message', label: 'Tell us more', type: 'textarea', required: true },
  ],
}

export const AmbassadorForm = () => <SimpleRegistration cfg={AMBASSADOR} />
export const VolunteerForm = () => <SimpleRegistration cfg={VOLUNTEER} />
export const PartnerForm = () => <SimpleRegistration cfg={PARTNER} />
