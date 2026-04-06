export const siteTitle = 'FinanceFlow — Calm Wealth Management'

export const navItems = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/accounts', label: 'Accounts' },
  { href: '/transactions', label: 'Transactions' },
  { href: '/analytics', label: 'Insights' },
]

export const sidebarItems = [
  { href: '/dashboard', label: 'Overview', icon: null, badge: null },
  { href: '/accounts', label: 'Accounts', icon: null, badge: null },
  { href: '/transactions', label: 'Transactions', icon: null, badge: '5' },
  { href: '/investments', label: 'Savings & Investments', icon: null, badge: null },
  { href: '/analytics', label: 'Insights', icon: null, badge: null },
  { href: '/cards', label: 'Card Control', icon: null, badge: null },
]

export const footerLinks = [
  { label: 'Overview', href: '/dashboard' },
  { label: 'Transactions', href: '/transactions' },
  { label: 'Insights', href: '/analytics' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]

export const sections = {
  designPhilosophy: 'Design Philosophy',
  designRationale: 'Design Rationale',
  clientInsights: 'Client Insights',
}

export const authTitles = {
  login: 'Sign in to FinanceFlow',
  register: 'Create your FinanceFlow account',
}

export const theme = {
  light: {
    background: '#f7f8fb',
    card: '#ffffff',
    primary: '#6c5ce7',
    accent: '#8e7be8',
    border: '#e6e9ee',
    foreground: '#0f172a',
    mutedForeground: '#6b7280',
  },
  dark: {
    background: '#0b1220',
    card: '#0f1724',
    primary: '#7c5cff',
    accent: '#a78bfa',
    border: '#1f2937',
    foreground: '#e6eef8',
    mutedForeground: '#9aa4b2',
  },
}

export default {
  siteTitle,
  navItems,
  sidebarItems,
  footerLinks,
  sections,
  authTitles,
  theme,
}
