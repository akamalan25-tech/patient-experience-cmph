import React from 'react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src="/logo.png" 
        alt="CMPH Medical Logo" 
        className="h-10 sm:h-12 w-auto object-contain drop-shadow-md"
      />
    </div>
  );
}
