export type CountryStatus =
  | 'network_country'
  | 'network_development'
  | 'chapter_development'
  | 'pilot_chapter'
  | 'active_chapter'

export type ChapterStatus = CountryStatus

export interface Representative { name: string; role: string; verified: boolean }

export const STATUS_LABEL: Record<CountryStatus, string> = {
  network_country: 'Network Country',
  network_development: 'Network Development',
  chapter_development: 'Chapter Development',
  pilot_chapter: 'Pilot Chapter',
  active_chapter: 'Active Chapter',
}

export const STATUS_HELP: Record<CountryStatus, string> = {
  network_country: 'Identified as part of the FAA network. No local chapter has been announced yet.',
  network_development: 'Early work to connect people and organisations in the country is under way.',
  chapter_development: 'A country chapter is being developed with local coordination.',
  pilot_chapter: 'A chapter is running pilot activities before wider rollout.',
  active_chapter: 'An established chapter delivering regular programme activities.',
}

export const STATUS_ORDER: CountryStatus[] = [
  'network_country',
  'network_development',
  'chapter_development',
  'pilot_chapter',
  'active_chapter',
]

export interface Country {
  slug: string
  name: string
  iso2: string
  /** Name as it appears in the world-atlas dataset used for the map. */
  mapName: string
  status: CountryStatus
  intro: string
  activities: string[]
  representatives: Representative[]
  divisionLabel: string
  divisions: string[]
}

const defaultIntro = (name: string) =>
  `${name} is one of the ten countries identified for the FAA network. No local chapter has been announced yet. If you live or work in ${name}, register your interest so we can connect people who want to help build financial awareness locally.`

const none: string[] = []

export const KENYA_COUNTIES = [
  'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 'Garissa', 'Homa Bay', 'Isiolo', 'Kajiado',
  'Kakamega', 'Kericho', 'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale', 'Laikipia',
  'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit', 'Meru', 'Migori', 'Mombasa', "Murang'a", 'Nairobi',
  'Nakuru', 'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu', 'Siaya', 'Taita-Taveta', 'Tana River',
  'Tharaka-Nithi', 'Trans Nzoia', 'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot',
]

export const COUNTRIES: Country[] = [
  {
    slug: 'ghana', name: 'Ghana', iso2: 'gh', mapName: 'Ghana', status: 'network_country',
    intro: `Ghana is home to CFLE Africa, the parent institution of FAA. It is one of the ten countries identified for the FAA network. FAA's country-level structure for Ghana has not been announced yet.`,
    activities: none, representatives: [], divisionLabel: 'Region',
    divisions: ['Ahafo', 'Ashanti', 'Bono', 'Bono East', 'Central', 'Eastern', 'Greater Accra', 'North East', 'Northern', 'Oti', 'Savannah', 'Upper East', 'Upper West', 'Volta', 'Western', 'Western North'],
  },
  {
    slug: 'kenya', name: 'Kenya', iso2: 'ke', mapName: 'Kenya', status: 'chapter_development',
    intro: 'Kenya is the first FAA country where a chapter is being developed. Nairobi is the initial coordination and engagement hub, with the aim of supporting outreach across all 47 counties over time.',
    activities: none, representatives: [], divisionLabel: 'County', divisions: KENYA_COUNTIES,
  },
  {
    slug: 'uganda', name: 'Uganda', iso2: 'ug', mapName: 'Uganda', status: 'network_country', intro: defaultIntro('Uganda'),
    activities: none, representatives: [], divisionLabel: 'Region', divisions: ['Central', 'Eastern', 'Northern', 'Western'],
  },
  {
    slug: 'malawi', name: 'Malawi', iso2: 'mw', mapName: 'Malawi', status: 'network_country', intro: defaultIntro('Malawi'),
    activities: none, representatives: [], divisionLabel: 'District',
    divisions: ['Balaka', 'Blantyre', 'Chikwawa', 'Chiradzulu', 'Chitipa', 'Dedza', 'Dowa', 'Karonga', 'Kasungu', 'Likoma', 'Lilongwe', 'Machinga', 'Mangochi', 'Mchinji', 'Mulanje', 'Mwanza', 'Mzimba', 'Neno', 'Nkhata Bay', 'Nkhotakota', 'Nsanje', 'Ntcheu', 'Ntchisi', 'Phalombe', 'Rumphi', 'Salima', 'Thyolo', 'Zomba'],
  },
  {
    slug: 'zambia', name: 'Zambia', iso2: 'zm', mapName: 'Zambia', status: 'network_country', intro: defaultIntro('Zambia'),
    activities: none, representatives: [], divisionLabel: 'Province',
    divisions: ['Central', 'Copperbelt', 'Eastern', 'Luapula', 'Lusaka', 'Muchinga', 'Northern', 'North-Western', 'Southern', 'Western'],
  },
  {
    slug: 'ethiopia', name: 'Ethiopia', iso2: 'et', mapName: 'Ethiopia', status: 'network_country', intro: defaultIntro('Ethiopia'),
    activities: none, representatives: [], divisionLabel: 'Region or city administration',
    divisions: ['Addis Ababa', 'Afar', 'Amhara', 'Benishangul-Gumuz', 'Central Ethiopia', 'Dire Dawa', 'Gambela', 'Harari', 'Oromia', 'Sidama', 'Somali', 'South Ethiopia', "South West Ethiopia Peoples'", 'Tigray'],
  },
  {
    slug: 'nigeria', name: 'Nigeria', iso2: 'ng', mapName: 'Nigeria', status: 'network_country', intro: defaultIntro('Nigeria'),
    activities: none, representatives: [], divisionLabel: 'State',
    divisions: ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Federal Capital Territory (Abuja)', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'],
  },
  {
    slug: 'south-africa', name: 'South Africa', iso2: 'za', mapName: 'South Africa', status: 'network_country', intro: defaultIntro('South Africa'),
    activities: none, representatives: [], divisionLabel: 'Province',
    divisions: ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape', 'Western Cape'],
  },
  {
    slug: 'lesotho', name: 'Lesotho', iso2: 'ls', mapName: 'Lesotho', status: 'network_country', intro: defaultIntro('Lesotho'),
    activities: none, representatives: [], divisionLabel: 'District',
    divisions: ['Berea', 'Butha-Buthe', 'Leribe', 'Mafeteng', 'Maseru', "Mohale's Hoek", 'Mokhotlong', "Qacha's Nek", 'Quthing', 'Thaba-Tseka'],
  },
  {
    slug: 'benin', name: 'Benin', iso2: 'bj', mapName: 'Benin', status: 'network_country', intro: defaultIntro('Benin'),
    activities: none, representatives: [], divisionLabel: 'Department',
    divisions: ['Alibori', 'Atacora', 'Atlantique', 'Borgou', 'Collines', 'Couffo', 'Donga', 'Littoral', 'Mono', 'Ouémé', 'Plateau', 'Zou'],
  },
]

export const COUNTRY_NAMES = COUNTRIES.map((c) => c.name)
export const COUNTRY_BY_NAME = Object.fromEntries(COUNTRIES.map((c) => [c.name, c]))
export const COUNTRY_BY_SLUG = Object.fromEntries(COUNTRIES.map((c) => [c.slug, c]))
export const OTHER_COUNTRY = 'Other country (not listed)'
