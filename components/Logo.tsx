
import React from 'react';

const Logo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 200 150"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="DigiEstate Logo"
  >
    <defs>
      <linearGradient id="houseGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0052D4" />
        <stop offset="100%" stopColor="#43C6AC" />
      </linearGradient>
      <linearGradient id="landGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9CECFB" />
        <stop offset="100%" stopColor="#65C7F7" />
      </linearGradient>
       <linearGradient id="circuitGradient" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#43C6AC" />
        <stop offset="100%" stopColor="#288f7a" />
      </linearGradient>
       <linearGradient id="landGradientGreen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#96E6A1" />
        <stop offset="100%" stopColor="#1E824C" />
      </linearGradient>
      <radialGradient id="sparkleGradient">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="1"/>
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0"/>
      </radialGradient>
    </defs>

    {/* Land */}
    <path
      d="M10,110 C40,90 80,125 120,105 S 170,90 190,115 L 190,130 L 10,130 Z"
      fill="url(#landGradientGreen)"
    />
    <path
      d="M10,115 C50,100 90,130 130,110 S 180,100 190,120 L 190,135 L 10,135 Z"
      fill="url(#landGradientGreen)"
      opacity="0.6"
    />
    
    {/* House Base */}
    <path
      d="M40,70 L40,110 L100,110 L100,60 L70,30 L40,60 Z"
      fill="url(#houseGradient)"
    />
     {/* Window */}
    <rect x="52" y="75" width="10" height="10" fill="#0A2C4A" />
    <rect x="64" y="75" width="10" height="10" fill="#0A2C4A" />
    <rect x="52" y="87" width="10" height="10" fill="#0A2C4A" />
    <rect x="64" y="87" width="10" height="10" fill="#0A2C4A" />

    {/* Circuit part */}
    <path
      d="M100,60 L100,110 L160,110 L160,70 L130,40 L100,60 Z"
      fill="url(#circuitGradient)"
    />

    {/* Circuit Lines */}
    <g stroke="#9CECFB" strokeWidth="1.5" fill="none" strokeLinecap="round">
      {/* Left side */}
      <path d="M50,110 V 95" />
      <circle cx="50" cy="92" r="2" fill="#9CECFB" />
      <path d="M60,110 V 100" />
      <circle cx="60" cy="97" r="2" fill="#9CECFB" />
      <path d="M70,110 V 95" />
      <circle cx="70" cy="92" r="2" fill="#9CECFB" />
      <path d="M45,92 H 75" />
      <path d="M40,70 H 30 V 80" />
      <circle cx="30" cy="83" r="2" fill="#9CECFB" />

      {/* Right side */}
      <path d="M150,70 V 60 H 140" />
      <circle cx="137" cy="60" r="2" />
      <path d="M145,110 V 90 H 155 V 110" />
      <circle cx="145" cy="87" r="2" />
      <circle cx="155" cy="87" r="2" />
      <path d="M135,110 V 100 H 125 V 110" />
      <circle cx="135" cy="97" r="2" />
      <path d="M115,110 V 95" />
      <circle cx="115" cy="92" r="2" />
      <path d="M125,80 H 140 V 90" />
      <circle cx="125" cy="77" r="2" />
      <path d="M130,45 L 120,55" />
      <circle cx="120" cy="58" r="2" />
       {/* Sparkle */}
       <path d="M110,65 L115, 60 L120, 65" />
       <path d="M115,60 V 55" />
       <circle cx="115" cy="60" r="5" fill="url(#sparkleGradient)" />
    </g>

    {/* Text */}
    <text
      x="100"
      y="142"
      fontFamily="sans-serif"
      fontSize="18"
      fontWeight="bold"
      fill="url(#landGradient)"
      textAnchor="middle"
    >
      Digi<tspan fill="#43C6AC">Estate</tspan>
    </text>
  </svg>
);

export default Logo;
