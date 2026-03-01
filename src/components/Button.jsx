import React from 'react';

const variants = {
    primary: 'bg-[#BFDF2A] hover:bg-[#A8C620] active:bg-[#87A018] text-[#111827] shadow-none hover:shadow-[0_4px_20px_rgba(191,223,42,0.4)] disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF]',
    secondary: 'bg-[#7C3AED] hover:bg-[#6528D0] active:bg-[#4E1FAD] text-white shadow-none hover:shadow-[0_4px_16px_rgba(124,58,237,0.35)] disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF]',
    ghost: 'bg-transparent hover:bg-neutral-100 active:bg-neutral-200 text-neutral-700 hover:text-neutral-900 border border-neutral-200 hover:border-neutral-300 disabled:bg-transparent disabled:text-neutral-400',
    danger: 'bg-red-500 hover:bg-red-600 active:bg-red-700 text-white shadow-none disabled:bg-neutral-200 disabled:text-neutral-400',
};

const sizes = {
    sm: 'h-[36px] px-[16px] text-[0.875rem] rounded-[10px]',
    md: 'h-[44px] px-[20px] text-[1rem] rounded-[10px]',
    lg: 'h-[52px] px-[24px] text-[1.125rem] rounded-[12px]',
};

export const Button = React.forwardRef(({
    className = '',
    variant = 'primary',
    size = 'md',
    disabled,
    children,
    ...props
}, ref) => {
    return (
        <button
            ref={ref}
            disabled={disabled}
            className={`
        inline-flex items-center justify-center font-sans font-semibold tracking-normal transition-all duration-200 ease-out cursor-pointer focus:outline-none focus-visible:ring-3 focus-visible:ring-[rgba(124,58,237,0.35)] focus-visible:ring-offset-2
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''}
        ${className}
      `}
            {...props}
        >
            {children}
        </button>
    );
});
Button.displayName = 'Button';
