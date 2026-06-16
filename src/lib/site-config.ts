export const siteConfig = {
  name: 'Dark Eagle Cyber',
  title: 'Dark Eagle Cyber — Transformamos Segurança em Vantagem Competitiva',
  description:
    'Ajudamos organizações a crescerem de forma segura, protegendo ativos digitais, reputação e a confiança de seus clientes com cibersegurança estratégica.',
  url: import.meta.env.VITE_SITE_URL ?? 'https://darkeagle.com.br',
  locale: 'pt_BR',
  twitterHandle: '@darkeagle',
  email: 'contato@darkeagle.com.br',
  phone: '+55 (11) 0000-0000',
  address: {
    street: 'São Paulo',
    city: 'São Paulo',
    region: 'SP',
    postalCode: '',
    country: 'BR',
  },
} as const;

export const navLinks = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/about' },
  { label: 'Contato', href: '/contact' },
] as const;
