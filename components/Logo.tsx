import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <img 
      src="https://i.ibb.co/dJPgBMCB/Frame-1171278763.png" 
      alt="Svastiya Financial Advisors" 
      className={className} 
    />
  );
};