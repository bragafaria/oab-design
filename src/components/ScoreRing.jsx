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
        brand: 'bg-[#BFDF2A]'
    };

    const trackColors = {
        default: 'bg-[#F3F4F6]',
        success: 'bg-[#DCFCE7]',
        warning: 'bg-[#FEF3C7]',
        error: 'bg-[#FEE2E2]',
        brand: 'bg-[#F3F4F6]'
    }

    // Ensure value is between 0 and 100
    const clampedValue = Math.min(Math.max(value, 0), 100);

    return (
        <div className={`w-full overflow-hidden rounded-full ${trackColors[variant]} ${heights[size]} ${className}`}>
            <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${variants[variant]}`}
                style={{ width: `${clampedValue}%` }}
            />
        </div>
    );
};

export const ScoreRing = ({
    score = 0,
    size = 'md',
    label
}) => {
    const sizes = {
        sm: { wrapper: 'w-16 h-16', stroke: 4, text: 'text-lg', labelOffset: 'mt-1 text-[10px]' },
        md: { wrapper: 'w-24 h-24', stroke: 6, text: 'text-2xl', labelOffset: 'mt-2 text-xs' },
        lg: { wrapper: 'w-32 h-32', stroke: 8, text: 'text-4xl', labelOffset: 'mt-2 text-sm' },
        xl: { wrapper: 'w-40 h-40', stroke: 10, text: 'text-5xl', labelOffset: 'mt-3 text-base' }
    };

    // Determine color based on score
    let colorClass = 'text-[#22C55E]'; // > 80
    let strokeColor = '#22C55E';
    if (score < 50) {
        colorClass = 'text-[#EF4444]';
        strokeColor = '#EF4444';
    } else if (score < 70) {
        colorClass = 'text-[#F59E0B]';
        strokeColor = '#F59E0B';
    } else if (score < 80) {
        colorClass = 'text-[#BFDF2A]'; // Lime for "Good"
        strokeColor = '#BFDF2A';
    }

    const { wrapper, stroke, text, labelOffset } = sizes[size] || sizes.md;
    const radius = 50 - stroke / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center font-sans">
            <div className={`relative flex items-center justify-center ${wrapper}`}>
                <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Track */}
                    <circle
                        className="text-[#F3F4F6]"
                        strokeWidth={stroke}
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="50"
                        cy="50"
                    />
                    {/* Progress Path */}
                    <circle
                        className={colorClass}
                        strokeWidth={stroke}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        stroke={strokeColor}
                        fill="transparent"
                        r={radius}
                        cx="50"
                        cy="50"
                        style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                    />
                </svg>
                <span className={`font-bold text-neutral-900 ${text}`}>
                    {score}<span className="text-[0.6em] text-neutral-500 ml-0.5">%</span>
                </span>
            </div>
            {label && (
                <span className={`font-medium text-neutral-600 ${labelOffset}`}>
                    {label}
                </span>
            )}
        </div>
    );
};
