
import React from 'react';

export const COACHING_INFO = {
  name: 'ROY INFOTECH COMPUTER EDUCATION',
  address: 'Kachchi Dargah, Banakghat Patna',
  mobile: '9060180354',
};

export const Logo: React.FC<{ className?: string }> = ({ className = "h-16 w-16" }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8" />
    <path 
      d="M30 30L70 70M70 30L30 70" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="round" 
    />
    <text 
      x="50" 
      y="55" 
      textAnchor="middle" 
      fontSize="12" 
      fill="currentColor" 
      fontWeight="bold"
    >RI</text>
  </svg>
);
