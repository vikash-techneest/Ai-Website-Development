import { Link } from 'react-router-dom';

export function BrandLogo({ variant = 'light', className = '', onClick }) {
  const isDarkBg = variant === 'dark';

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`inline-flex items-center group focus:outline-none shrink-0 ${className}`}
      aria-label="Codivox Innovations Home"
    >
      <img
        src={isDarkBg ? '/images/codivox-logo-dark.png' : '/images/codivox-logo-light.png'}
        alt="Codivox"
        className="h-8 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </Link>
  );
}
