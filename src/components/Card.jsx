import React from 'react';

export const Card = ({
    children,
    title,
    footer,
    className = ''
}) => {
    return (
        <div className={`
      bg-white border text-neutral-900 border-[#F3F4F6] rounded-[16px] 
      shadow-[0_2px_8px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)]
      hover:shadow-[0_8px_24px_rgba(0,0,0,0.1),0_4px_8px_rgba(0,0,0,0.06)] 
      transition-shadow duration-200 ease-out flex flex-col
      ${className}
    `}>
            {title && (
                <div className="border-b border-[#F3F4F6] px-6 pt-5 pb-4">
                    <h3 className="text-[1.125rem] font-semibold font-sans">{title}</h3>
                </div>
            )}
            <div className="p-6 flex-1 flex flex-col">
                {children}
            </div>
            {footer && (
                <div className="border-t border-[#F3F4F6] bg-[#FAFAFA] px-6 py-4 rounded-b-[16px]">
                    {footer}
                </div>
            )}
        </div>
    );
};
