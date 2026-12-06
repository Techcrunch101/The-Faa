export const SITE = {
  name: 'Financial Awareness Associates',
  short: 'FAA',
  parent: 'CFLE Africa',
  parentUrl: 'https://cfleafrica.org/',
  tagline: 'Educate · Empower · Thrive',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'shanicesingira01@gmail.com',
  phone: '+254 115 265 874',
  phoneHref: 'tel:+254115265874',
  // CFLE Africa's own channels. Replace with FAA-specific accounts when they exist.
  social: [
    { label: 'Facebook', href: 'https://facebook.com/cfleafrica/' },
    { label: 'Instagram', href: 'https://www.instagram.com/cfle_africa/' },
    { label: 'X (Twitter)', href: 'http://twitter.com/cfleafrica' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCrNU-l-BnO5O60dwl8Gfm_w' },
  ],
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/network', label: 'Our Network' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
]
