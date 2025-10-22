import React from 'react';

const Logo = ({ height = 70 }) => {
  const width = (height * 200) / 80; // maintain aspect ratio

  return (
    <svg width={width} height={height} viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(10,10)">
        {/* HH letters with decorative swirl */}
        <path d="M30,20 C35,15 40,20 45,25 S50,30 55,25" stroke="#E4A853" fill="none" strokeWidth="2"/>
        <path d="M60,20 C65,15 70,20 75,25 S80,30 85,25" stroke="#E4A853" fill="none" strokeWidth="2"/>
        <text x="30" y="40" fontFamily="Playfair Display" fontSize="36" fontWeight="700" fill="#E4A853">HH</text>
        
        {/* Beauty Salon text */}
        <text x="30" y="60" fontFamily="Arial" fontSize="12" fill="#E4A853">BEAUTY SALON</text>
      </g>
    </svg>
  );
};

export default Logo; 