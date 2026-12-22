import React from 'react';

interface PartnerImageFrameProps {
    src: string;
    alt: string;
    className?: string;
}

export default function PartnerImageFrame({ src, alt, className = '' }: PartnerImageFrameProps) {
    return (
        <div className={`py-4 sm:py-6 px-5 sm:px-8 border-2 border-[#C41230] rounded-2xl flex items-center justify-center cursor-default min-w-[170px] sm:min-w-[220px] h-28 sm:h-36 shadow-sm hover:shadow-[0_0_15px_rgba(196,18,48,0.3)] transition-all duration-300 ${className}`}>
            <img 
                src={src} 
                alt={alt} 
                className="max-w-full max-h-full object-contain" 
                loading="lazy"
            />
        </div>
    );
}
