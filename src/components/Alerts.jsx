import React from 'react';

export const Toast = ({
    variant = 'success',
    title,
    message,
    primaryAction,
    className = ''
}) => {
    const styles = {
        success: { border: 'border-l-4 border-l-[#22C55E]', icon: 'text-[#22C55E]' },
        error: { border: 'border-l-4 border-l-[#EF4444]', icon: 'text-[#EF4444]' },
        warning: { border: 'border-l-4 border-l-[#F59E0B]', icon: 'text-[#F59E0B]' },
        info: { border: 'border-l-4 border-l-[#3B82F6]', icon: 'text-[#3B82F6]' },
    };

    const icons = {
        success: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>,
        error: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
        warning: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
        info: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
    };

    return (
        <div className={`w-full max-w-[360px] bg-white rounded-[12px] border border-[#E5E7EB] shadow-[0_8px_24px_rgba(0,0,0,0.12)] p-4 flex gap-3 ${styles[variant].border} ${className}`}>
            <div className={`shrink-0 ${styles[variant].icon}`}>
                {icons[variant]}
            </div>
            <div className="flex-1 font-sans">
                <h4 className="text-[0.875rem] font-semibold text-[#111827] leading-tight mb-1">{title}</h4>
                <p className="text-[0.8125rem] text-[#6B7280] leading-snug">{message}</p>
                {primaryAction && (
                    <button className="mt-2 text-[0.8125rem] font-semibold text-[#7C3AED] hover:text-[#6528D0] transition-colors">
                        {primaryAction}
                    </button>
                )}
            </div>
            <button className="shrink-0 text-[#9CA3AF] hover:text-[#374151] transition-colors h-fit p-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
        </div>
    );
};

export const Alert = ({
    variant = 'info',
    title,
    message,
    className = ''
}) => {
    const styles = {
        info: { bg: 'bg-[#DBEAFE]', border: 'border-[#93C5FD]', icon: 'text-[#3B82F6]', title: 'text-[#1D4ED8]', body: 'text-[#1E40AF]' },
        success: { bg: 'bg-[#DCFCE7]', border: 'border-[#86EFAC]', icon: 'text-[#22C55E]', title: 'text-[#15803D]', body: 'text-[#166534]' },
        warning: { bg: 'bg-[#FEF3C7]', border: 'border-[#FCD34D]', icon: 'text-[#F59E0B]', title: 'text-[#B45309]', body: 'text-[#92400E]' },
        error: { bg: 'bg-[#FEE2E2]', border: 'border-[#FCA5A5]', icon: 'text-[#EF4444]', title: 'text-[#B91C1C]', body: 'text-[#991B1B]' },
    };

    const icons = {
        success: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>,
        error: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>,
        warning: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
        info: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
    };

    return (
        <div className={`w-full rounded-[10px] border px-4 py-3.5 flex gap-3 ${styles[variant].bg} ${styles[variant].border} ${className}`}>
            <div className={`shrink-0 ${styles[variant].icon}`}>
                {icons[variant]}
            </div>
            <div className="flex-1 font-sans">
                <h4 className={`text-[0.875rem] font-semibold leading-tight mb-1 ${styles[variant].title}`}>{title}</h4>
                <p className={`text-[0.8125rem] leading-snug ${styles[variant].body}`}>{message}</p>
            </div>
        </div>
    );
};
