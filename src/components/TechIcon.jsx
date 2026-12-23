import {
  BarChart3,
  Code2,
  Megaphone,
  Palette,
  Rocket,
  Search,
  Share2,
  Webhook,
} from 'lucide-react';

const DEVICON_URLS = {
  HTML5: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  CSS3: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  Bootstrap: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  Laravel: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
  PHP: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
  MySQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  WordPress: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg',
  Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  Canva: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg',
};

function BrandSvg({ name, size }) {
  switch (name) {
    case 'CursorAI':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 2L21 7L12 12L3 7L12 2Z" fill="currentColor" />
          <path d="M12 12V22L21 17V7L12 12Z" fill="currentColor" fillOpacity="0.55" />
        </svg>
      );
    case 'Claude':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#D97757" />
          <path
            d="M12 5.5V18.5M5.5 12H18.5M7.4 7.4L16.6 16.6M16.6 7.4L7.4 16.6"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'Antigravity':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="agy-grad" x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
          </defs>
          <path
            d="M5 19C7.5 12 10 5 12 5C14 5 16.5 12 19 19"
            stroke="url(#agy-grad)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="14" r="2" fill="#0D9488" />
        </svg>
      );
    case 'ChatGPT':
    case 'Codex':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          <path
            d="M12 6.5L16.8 9.25V14.75L12 17.5L7.2 14.75V9.25L12 6.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill={name === 'ChatGPT' ? '#10A37F' : '#3B82F6'} />
        </svg>
      );
    case 'Perplexity':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#141816" />
          <path
            d="M12 5.5V18.5M7 8.5L12 12L17 8.5M7 15.5L12 12L17 15.5M7 8.5V15.5M17 8.5V15.5"
            stroke="#2DD4BF"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

const LUCIDE_MAP = {
  'REST API Integration': { Icon: Webhook, color: '#0D9488' },
  'REST API': { Icon: Webhook, color: '#0D9488' },
  'Power BI': { Icon: BarChart3, color: '#D97706' },
  'AI Tools': { Icon: Rocket, color: '#0D9488' },
  SEO: { Icon: Search, color: '#0D9488' },
  Deployment: { Icon: Rocket, color: '#F43F5E' },
  'Creative Designs': { Icon: Palette, color: '#EC4899' },
  'Social Media Marketing': { Icon: Share2, color: '#8B5CF6' },
  'Meta Ads': { Icon: Megaphone, color: '#2563EB' },
};

export function LinkedinIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function GithubIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.67 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export default function TechIcon({ name, size = 18, className = '', colored = true }) {
  const logoUrl = DEVICON_URLS[name];

  if (logoUrl) {
    const isWordPress = name === 'WordPress';
    return (
      <img
        src={logoUrl}
        alt={name}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`object-contain shrink-0 ${
          isWordPress ? 'wp-logo-dark' : ''
        } ${className}`}
        loading="lazy"
      />
    );
  }

  const brand = BrandSvg({ name, size });
  if (brand) {
    return <span className={`inline-flex shrink-0 ${className}`}>{brand}</span>;
  }

  const entry = LUCIDE_MAP[name] || { Icon: Code2, color: 'currentColor' };
  const { Icon, color } = entry;

  return (
    <Icon
      size={size}
      className={`shrink-0 ${className}`}
      style={colored ? { color } : undefined}
      aria-hidden="true"
    />
  );
}
