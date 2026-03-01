import React from 'react';

export const Onboarding = () => {
    return (
        <div className="flex flex-col gap-12 font-sans w-full">

            {/* 20a. Multi-Step Progress Indicator */}
            <div className="w-full max-w-[800px] mx-auto bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-8">
                <div className="flex justify-between items-center relative">

                    {/* Connecting lines */}
                    <div className="absolute top-[16px] left-[40px] right-[40px] h-[2px] bg-[#E5E7EB] z-0" />
                    <div className="absolute top-[16px] left-[40px] w-[25%] h-[2px] bg-[#7C3AED] z-0" />

                    {/* Steps */}
                    <Step status="completed" label="Perfil" />
                    <Step status="current" label="Diagnóstico" number="2" />
                    <Step status="future" label="Plano" number="3" />
                    <Step status="future" label="Fase da Prova" number="4" />
                    <Step status="future" label="Começar" number="5" />

                </div>
            </div>

            {/* 20b. Onboarding Option Card */}
            <div className="w-full flex justify-center gap-6 flex-wrap">

                <div className="w-[300px] bg-[#F5F0FF] rounded-[16px] p-6 shadow-sm border-[2px] border-[#7C3AED] relative cursor-pointer hover:shadow-md transition-shadow">
                    <div className="absolute top-4 right-4 text-[#7C3AED]">
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" /></svg>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[24px] mb-4 shadow-sm text-[#7C3AED]">🚀</div>
                    <h4 className="text-[1.125rem] font-bold text-[#111827] leading-tight mb-2">Reta Final<br /><span className="text-[14px] font-medium text-[#6B7280]">(menos de 3 meses)</span></h4>
                    <p className="text-[13px] text-[#4B5563] leading-[1.5]">Preciso de resultado rápido. Foco apenas no que mais cai nas provas.</p>
                </div>

                <div className="w-[300px] bg-white rounded-[16px] p-6 shadow-sm border border-[#E5E7EB] relative cursor-pointer hover:border-[#D1D5DB] transition-all">
                    <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[24px] mb-4 shadow-sm text-[#9CA3AF]">📚</div>
                    <h4 className="text-[1.125rem] font-bold text-[#111827] leading-tight mb-2">Preparação Completa<br /><span className="text-[14px] font-medium text-[#6B7280]">(6-12 meses)</span></h4>
                    <p className="text-[13px] text-[#6B7280] leading-[1.5]">Quero construir uma base sólida e passar com segurança no próximo ano.</p>
                </div>

                <div className="w-[300px] bg-white rounded-[16px] p-6 shadow-sm border border-[#E5E7EB] relative cursor-pointer hover:border-[#D1D5DB] transition-all">
                    <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[24px] mb-4 shadow-sm text-[#9CA3AF]">⚖️</div>
                    <h4 className="text-[1.125rem] font-bold text-[#111827] leading-tight mb-2">Segunda Fase<br /><span className="text-[14px] font-medium text-[#6B7280]">(Específica)</span></h4>
                    <p className="text-[13px] text-[#6B7280] leading-[1.5]">Já passei na 1ª fase e preciso focar na peça prático-profissional.</p>
                </div>

            </div>

        </div>
    );
};

const Step = ({ status, label, number }) => {
    return (
        <div className="flex flex-col items-center gap-3 z-10 w-[80px]">
            {status === 'completed' ? (
                <div className="w-[32px] h-[32px] rounded-full bg-[#7C3AED] text-white flex items-center justify-center shadow-sm">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
            ) : status === 'current' ? (
                <div className="w-[32px] h-[32px] rounded-full bg-white border-[2px] border-[#7C3AED] ring-4 ring-[#F5F0FF] text-[#7C3AED] flex items-center justify-center font-bold text-[14px] shadow-sm">
                    {number}
                </div>
            ) : (
                <div className="w-[32px] h-[32px] rounded-full bg-white border border-[#D1D5DB] text-[#9CA3AF] flex items-center justify-center font-bold text-[14px]">
                    {number}
                </div>
            )}
            <span className={`text-[13px] font-bold uppercase tracking-widest text-center ${status === 'current' ? 'text-[#7C3AED]' : status === 'completed' ? 'text-[#111827]' : 'text-[#9CA3AF]'}`}>
                {label}
            </span>
        </div>
    );
}
