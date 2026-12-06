export interface Programme {
  slug: string
  title: string
  short: string
  serves: string
  activities: string[]
  participate: string
}

/**
 * Programme descriptions state focus areas and the kind of activities each programme is designed to support.
 * They do not claim results, numbers or events. Admins can edit these in the programmes table.
 */
export const PROGRAMMES: Programme[] = [
  {
    slug: 'financial-literacy-education',
    title: 'Financial Literacy Education',
    short: 'Budgeting, saving, borrowing, insurance and judging financial offers.',
    serves: 'Anyone who wants stronger everyday money skills, including first-time earners and households.',
    activities: ['Workshops and training sessions', 'Simple learning guides', 'Community Q&A and money conversations'],
    participate: 'Join as a member and tell us which topics you want to learn.',
  },
  {
    slug: 'youth-and-wealth-development',
    title: 'Youth and Wealth Development',
    short: 'Money habits for young people before debt or their first salary.',
    serves: 'Students and young adults, with guardian consent for anyone under 18.',
    activities: ['School and campus sessions', 'Mentorship connections', 'Youth-friendly learning materials'],
    participate: 'Join as a member, or volunteer to mentor or help organise youth sessions.',
  },
  {
    slug: 'women-and-financial-empowerment',
    title: 'Women and Financial Empowerment',
    short: 'Practical money skills, savings groups and enterprise finance.',
    serves: 'Women, women-led groups and small enterprise owners.',
    activities: ['Savings-group awareness sessions', 'Business finance basics', 'Peer learning circles'],
    participate: 'Join as a member, or apply as an ambassador to support women-focused outreach.',
  },
  {
    slug: 'investment-awareness',
    title: 'Investment Awareness',
    short: 'How investments work, their risks, and how to spot unrealistic promises.',
    serves: 'Savers and first-time investors who want to understand risk before they commit money.',
    activities: ['Introductory investment talks', 'Scam and fraud awareness', 'Expert panel discussions'],
    participate: 'Join as a member, or contact us if you are a professional who can speak at sessions.',
  },
  {
    slug: 'community-financial-education',
    title: 'Community Financial Education',
    short: 'Outreach in markets, churches, mosques, cooperatives and community halls.',
    serves: 'Communities that rarely get access to structured financial education.',
    activities: ['Local outreach sessions', 'Partnerships with community groups', 'Training for community volunteers'],
    participate: 'Become a volunteer, or tell us about a community that could benefit.',
  },
  {
    slug: 'financial-wellness-and-research',
    title: 'Financial Wellness and Research',
    short: 'Studying community needs to improve programmes and resources.',
    serves: 'FAA teams, partners and policymakers who need evidence about real community needs.',
    activities: ['Needs assessments such as the member registration questionnaire', 'Aggregated community insights', 'Learning resources shaped by findings'],
    participate: 'Complete the member registration. Your responses help plan programmes.',
  },
]
