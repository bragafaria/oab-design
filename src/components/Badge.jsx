import React from 'react';

const variants = {
    default: 'bg-[#F3F4F6] text-[#374151]',
    brand: 'bg-[#F7FCDE] text-[#3F520A]',
    success: 'bg-[#DCFCE7] text-[#15803D]',
    warning: 'bg-[#FEF3C7] text-[#B45309]',
    error: 'bg-[#FEE2E2] text-[#B91C1C]',
    info: 'bg-[#DBEAFE] text-[#1D4ED8]',
    phase1: 'bg-[#F5F0FF] text-[#4C1D95]',
    phase2: 'bg-[#EDE0FF] text-[#4C1D95]',
    streak: 'bg-[#FFF7ED] text-[#9A3412]',
};

export const Badge = ({
    children,
    variant = 'default',
    className = ''
}) => {
    return (
        <span className={`
      inline-flex items-center justify-center font-sans font-medium rounded-full
      text-[0.75rem] px-[10px] py-[3px] h-[22px]
      ${variants[variant] || variants.default}
      ${className}
    `}>
            {children}
        </span>
    );
};
