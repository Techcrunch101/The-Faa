export interface Resource {
  id: string
  title: string
  category: string
  description: string
  url: string
  source: string
  published?: string // ISO date
}

/**
 * Starter library. Every item is a real, publicly listed CFLE Africa publication (verified on cfleafrica.org).
 * Once Supabase is connected, items published in the admin area replace this list.
 */
export const RESOURCE_CATEGORIES = ['Reports', 'Articles', 'Guides', 'Learning materials', 'Programme documents', 'External resources']

export const STARTER_RESOURCES: Resource[] = [
  {
    id: 'cfle-annual-report-2023-24',
    title: 'CFLE Africa Annual Report 2023–2024',
    category: 'Reports',
    description: "The parent institution's annual report.",
    url: 'https://cfleafrica.org/wp-content/uploads/2024/09/CFLE-AFRICA-ANNUAL-REPORT-2023-2024.080824.vpd_.pdf',
    source: 'CFLE Africa',
    published: '2024-09-08',
  },
  {
    id: 'cfle-money-language',
    title: "Valentine's Day Is Here! What's Your Money Language?",
    category: 'Articles',
    description: 'A short article on how people think and talk about money.',
    url: 'https://cfleafrica.org/valentines-day-is-here-whats-your-money-language-2/',
    source: 'CFLE Africa blog',
    published: '2025-02-14',
  },
  {
    id: 'cfle-negpa-2024',
    title: 'National Estate & Gift Planning Awareness Conference 2024: Giving Back Means Giving Forward',
    category: 'Articles',
    description: 'Write-up of the 2024 estate and gift planning awareness conference.',
    url: 'https://cfleafrica.org/national-estate-gift-planning-awareness-conference-2024-giving-back-means-giving-forward/',
    source: 'CFLE Africa blog',
    published: '2024-10-21',
  },
  {
    id: 'cfle-finlit-month',
    title: 'Financial Literacy Month: Things To Do',
    category: 'Articles',
    description: 'Ideas for marking Financial Literacy Month.',
    url: 'https://cfleafrica.org/financial-literacy-month-things-to-do/',
    source: 'CFLE Africa blog',
    published: '2024-04-01',
  },
  {
    id: 'cfle-estate-gift',
    title: 'Estate and Gift Planning Awareness: No Estate and Gift Plan Means No Control',
    category: 'Articles',
    description: 'Why having an estate and gift plan matters.',
    url: 'https://cfleafrica.org/estate-and-gift-planning-awareness-no-estate-and-gift-plan-means-no-control/',
    source: 'CFLE Africa blog',
    published: '2023-10-09',
  },
  {
    id: 'cfle-legacy-giving',
    title: 'Legacy Giving: An Opportunity for the Legal and Financial Community',
    category: 'Articles',
    description: 'An article on legacy giving for legal and financial professionals.',
    url: 'https://cfleafrica.org/legacy-giving-an-opportunity-for-the-legal-and-financial-community/',
    source: 'CFLE Africa blog',
    published: '2023-10-03',
  },
  {
    id: 'cfle-personal-finance-knowledge',
    title: 'Personal Finance Knowledge',
    category: 'Learning materials',
    description: 'Key definitions, reflective questions and eLearning from CFLE Africa.',
    url: 'https://cfleafrica.org/personal-finance-knowledge/',
    source: 'CFLE Africa',
  },
]
