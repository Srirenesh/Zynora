/**
 * Central site configuration and configurable contact/integration placeholders.
 * Replace placeholder URLs or set VITE_CONTACT_ENDPOINT in .env for live form submission.
 */
export const SITE_CONFIG = {
  brandName: 'ZYNORA',
  tagline: 'ideas in, code out.',
  creator: 'Srirenesh M',
  portfolioUrl: 'https://sri-renesh-portfolio.vercel.app',
  portfolioDisplay: 'sri-renesh-portfolio.vercel.app',
  statusText: 'open for work',
  copyrightYear: 2026,

  // Backend / Form endpoint (defaults to FormSubmit AJAX forwarding to zynora242@gmail.com)
  // Override with VITE_CONTACT_ENDPOINT in .env if using Formspree, Web3Forms, or a custom API.
  contactEndpoint:
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ||
    'https://formsubmit.co/ajax/zynora242@gmail.com',

  // Configurable contact channels
  contact: {
    email: 'zynora242@gmail.com',
    whatsappNumber: '919894567704',
    whatsappUrl: 'https://wa.me/919894567704?text=Hi%20ZYNORA%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    whatsappDisplay: '+91 98945 67704',
    phoneTelUrl: 'tel:+919894567704',
  },
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'college-projects', label: 'College Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;
