/**
 * Community Registration & Financial Needs Assessment.
 * 30 questions in six sections. Wording and answer options are preserved from the source questionnaire.
 * Question numbers (n) are stable identifiers: answers are stored under keys q1 ... q30.
 */
export type QType = 'text' | 'textarea' | 'radio' | 'checkbox' | 'country' | 'area' | 'contact'

export interface Question {
  n: number
  type: QType
  label: string
  hint?: string
  options?: string[]
  required: boolean
}

export interface Section {
  id: number
  title: string
  intro: string
  questions: Question[]
}

export const ASSESSMENT: Section[] = [
  {
    id: 1,
    title: 'Personal Information and Demographics',
    intro: 'Tell us a little about yourself so we can connect you with the right country network.',
    questions: [
      { n: 1, type: 'text', label: 'What is your full name?', required: true },
      { n: 2, type: 'radio', label: 'What is your gender?', options: ['Male', 'Female', 'Prefer not to say', 'Other'], required: true },
      { n: 3, type: 'radio', label: 'What is your age range?', options: ['Below 18', '18–24', '25–34', '35–44', '45–54', '55 and above'], required: true },
      { n: 4, type: 'country', label: 'Which country do you currently reside in?', required: true },
      { n: 5, type: 'area', label: 'Which county, region, province, district or equivalent administrative area do you live in?', required: true },
      {
        n: 6, type: 'radio', label: 'What is your current occupation or professional status?',
        options: ['Student', 'Employed (Private Sector)', 'Employed (Public Sector)', 'Entrepreneur/Business Owner', 'Freelancer/Self-employed', 'Unemployed/Job Seeking', 'Other'],
        required: true,
      },
      { n: 7, type: 'text', label: 'Which organization or institution are you affiliated with?', hint: 'Optional', required: false },
      { n: 8, type: 'contact', label: 'Please provide your contact information.', hint: 'Give at least an email address or a phone number.', required: true },
    ],
  },
  {
    id: 2,
    title: 'Financial Literacy and Knowledge',
    intro: 'These questions help us understand where people are starting from. There are no right or wrong answers.',
    questions: [
      { n: 9, type: 'radio', label: 'How would you rate your current level of financial literacy?', options: ['Beginner', 'Basic', 'Intermediate', 'Advanced'], required: true },
      { n: 10, type: 'radio', label: 'Have you received any formal financial education or training before?', options: ['Yes', 'No'], required: true },
      {
        n: 11, type: 'checkbox', label: 'Which financial topics would you like to understand better?', hint: 'Select all that apply.',
        options: [
          'Personal budgeting and saving', 'Investment and wealth creation', 'Stocks, bonds and capital markets', 'SACCOs and money market funds',
          'Real estate investment', 'Entrepreneurship and business finance', 'Debt management', 'Insurance and retirement planning', 'Taxation', 'Digital finance and fintech',
        ],
        required: true,
      },
      { n: 12, type: 'textarea', label: 'What is your biggest financial challenge currently?', required: false },
      { n: 13, type: 'textarea', label: 'What financial goal are you currently working towards?', required: false },
      {
        n: 14, type: 'radio', label: 'Where do you usually get financial information or advice?',
        options: ['Social media', 'Financial institutions/Banks', 'Financial advisors', 'Friends and family', 'Books and online resources', 'Workshops and seminars', 'Other'],
        required: true,
      },
    ],
  },
  {
    id: 3,
    title: 'Interests and Expectations',
    intro: 'Help us understand what you hope to get from the community.',
    questions: [
      { n: 15, type: 'textarea', label: 'Why are you interested in joining this community?', required: false },
      { n: 16, type: 'textarea', label: 'What would you like to gain from being a member of this community?', required: false },
      { n: 17, type: 'textarea', label: 'What specific financial knowledge or skills do you feel are missing in your life?', required: false },
      { n: 18, type: 'textarea', label: 'What financial literacy issues do you believe need more attention in your country?', required: false },
      { n: 19, type: 'textarea', label: 'What would make this community genuinely valuable to you?', required: false },
    ],
  },
  {
    id: 4,
    title: 'Programmes and Engagement',
    intro: 'Tell us how you would like to take part.',
    questions: [
      {
        n: 20, type: 'checkbox', label: 'Which activities would you be most interested in?', hint: 'Select all that apply.',
        options: [
          'Financial literacy workshops', 'Investment education', 'Expert discussions and panel sessions', 'Networking events',
          'Mentorship programmes', 'Conferences and summits', 'Practical financial training', 'Community outreach',
        ],
        required: true,
      },
      { n: 21, type: 'radio', label: 'Would you prefer physical, virtual or hybrid engagements?', options: ['Physical', 'Virtual', 'Hybrid'], required: true },
      { n: 22, type: 'radio', label: 'How frequently would you like the community to organize activities?', options: ['Weekly', 'Monthly', 'Quarterly'], required: true },
      { n: 23, type: 'textarea', label: 'What days and times are most convenient for you?', required: false },
    ],
  },
  {
    id: 5,
    title: 'Community Participation and Geographic Reach',
    intro: 'This helps us plan activities close to where people live.',
    questions: [
      { n: 24, type: 'radio', label: 'Would you be willing to attend physical events in your country?', options: ['Yes', 'No', 'Depending on the location'], required: true },
      { n: 25, type: 'radio', label: 'Would you be interested in participating in programmes within your local administrative area?', options: ['Yes', 'No', 'Maybe'], required: true },
      { n: 26, type: 'radio', label: 'Would you be interested in volunteering, mentoring or helping organize community activities?', options: ['Yes', 'No', 'Maybe'], required: true },
      { n: 27, type: 'textarea', label: 'Are there universities, organizations or communities in your area that could benefit from financial literacy programmes?', required: false },
    ],
  },
  {
    id: 6,
    title: 'Sustainability and Feedback',
    intro: 'Last section. Your answers help shape how FAA is sustained and what it offers first.',
    questions: [
      { n: 28, type: 'radio', label: 'Would you be comfortable contributing towards membership or specific programmes if necessary?', options: ['Yes', 'No', 'Depending on the cost and benefits'], required: true },
      { n: 29, type: 'radio', label: 'Would you be interested in helping identify sponsors, partners or institutional collaborations?', options: ['Yes', 'No', 'Maybe'], required: true },
      { n: 30, type: 'textarea', label: 'What is the ONE financial literacy programme or initiative you would like to see FAA introduce in your country?', required: false },
    ],
  },
]

export const ALL_QUESTIONS: Question[] = ASSESSMENT.flatMap((s) => s.questions)

/** Answer shape: q1..q30 as string | string[]; q8 is stored as q8_phone and q8_email. */
export type Answers = Record<string, string | string[]>

export const MINOR_AGE = 'Below 18'
