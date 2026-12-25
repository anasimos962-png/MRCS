import { useState } from 'react';

interface SchoolCrestProps {
  className?: string;
}

const OFFICIAL_LOGO_URL = 'https://saintmariarubatto.com/images/logo.png';

export function SchoolCrest({ className = 'h-10 w-10' }: SchoolCrestProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={OFFICIAL_LOGO_URL}
        alt="Saint Maria Rubatto Catholic School official logo"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`object-contain ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Saint Maria Rubatto Catholic School Crest"
    >
      <path
        d="M32 5L54 13V30C54 44.5 44.5 54.5 32 59C19.5 54.5 10 44.5 10 30V13L32 5Z"
        className="fill-[#0F3D6E] stroke-[#B4832C] dark:fill-[#162742] dark:stroke-[#D4A853]"
        strokeWidth="2"
      />
      <path
        d="M32 10L49 16.5V30C49 41.2 41.8 49.4 32 53.3C22.2 49.4 15 41.2 15 30V16.5L32 10Z"
        className="stroke-[#D4A853]/45"
        strokeWidth="1"
      />
      <path
        d="M32 16V33M25 22.5H39"
        className="stroke-[#D4A853]"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M21 38.5C24.5 36.5 28.5 36.5 32 39C35.5 36.5 39.5 36.5 43 38.5V45.5C39.5 43.8 35.5 43.8 32 46C28.5 43.8 24.5 43.8 21 45.5V38.5Z"
        className="fill-white/95 stroke-[#D4A853]"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M32 39V46" className="stroke-[#0F3D6E]/60" strokeWidth="1.2" />
    </svg>
  );
}
