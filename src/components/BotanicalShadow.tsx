import React from 'react';

interface BotanicalShadowProps {
  className?: string;
}

export const BotanicalShadow: React.FC<BotanicalShadowProps> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none opacity-[0.06] blur-[2px] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M390 10C340 45 310 110 270 165C230 220 175 260 110 290"
        stroke="#1A1A1A"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <ellipse cx="320" cy="70" rx="52" ry="18" transform="rotate(-32 320 70)" fill="#1A1A1A" />
      <ellipse cx="265" cy="120" rx="58" ry="20" transform="rotate(-18 265 120)" fill="#1A1A1A" />
      <ellipse cx="345" cy="145" rx="46" ry="16" transform="rotate(-55 345 145)" fill="#1A1A1A" />
      <ellipse cx="225" cy="185" rx="55" ry="18" transform="rotate(-28 225 185)" fill="#1A1A1A" />
      <ellipse cx="290" cy="215" rx="48" ry="16" transform="rotate(-62 290 215)" fill="#1A1A1A" />
      <ellipse cx="170" cy="235" rx="46" ry="15" transform="rotate(-20 170 235)" fill="#1A1A1A" />
    </svg>
  );
};
