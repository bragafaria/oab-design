import React from 'react';

export const ProgressBar = ({
    value = 50,
    variant = 'default',
    size = 'md',
    className = ''
}) => {
    const heights = {
        sm: 'h-1.5',
        md: 'h-2',
        lg: 'h-3'
    };

    const variants = {
        default: 'bg-[#7C3AED]',
        success: 'bg-[#22C55E]',
        warning: 'bg-[#F59E0B]',
        error: 'bg-[#EF4444]',
        brand: 'bg-[#BFDF2A]',
        orange: 'bg-[#F97316]'
    };

    const trackColor = 'bg-[#F3F4F6]';

    // Ensure value is between 0 and 100
    const clampedValue = Math.min(Math.max(value, 0), 100);

    return (
        <div className={`w-full overflow-hidden rounded-full ${trackColor} ${heights[size]} ${className}`}>
            <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${variants[variant] || variants.default}`}
                style={{ width: `${clampedValue}%` }}
            />
        </div>
    );
};
