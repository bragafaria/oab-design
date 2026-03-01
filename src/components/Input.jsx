import React from 'react';

export const Input = React.forwardRef(({
    className = '',
    label,
    error,
    helperText,
    id,
    ...props
}, ref) => {
    const generatedId = id || Math.random().toString();

    return (
        <div className={`space-y-1.5 font-sans ${className}`}>
            {label && (
                <label htmlFor={generatedId} className="block text-[0.875rem] font-medium text-[#374151]">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={generatedId}
                    ref={ref}
                    className={`
            block w-full h-[44px] px-[16px] py-[10px] text-[1rem] bg-white border rounded-[10px]
            text-[#111827] placeholder-[#9CA3AF] font-sans transition-colors duration-200
            hover:bg-[#FAFAFA] hover:border-[#D1D5DB]
            focus:outline-none focus:ring-3 focus:ring-[rgba(124,58,237,0.25)] focus:border-[#7C3AED]
            disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF] disabled:border-[#F3F4F6] disabled:cursor-not-allowed
            ${error ? 'border-red-500 bg-[#FFF5F5] focus:border-red-500 focus:ring-red-200' : 'border-[#E5E7EB]'}
          `}
                    {...props}
                />
            </div>
            {(error || helperText) && (
                <p className={`text-[0.75rem] ${error ? 'text-red-500' : 'text-[#6B7280]'}`}>
                    {error || helperText}
                </p>
            )}
        </div>
    );
});
Input.displayName = 'Input';
