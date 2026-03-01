import React from 'react';
import { Avatar } from './Avatar';

export const Chat = () => {
    return (
        <div className="w-full bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] flex flex-col min-h-[400px] overflow-hidden">
            {/* Header */}
            <div className="h-[64px] border-b border-[#F3F4F6] flex items-center justify-between px-4 bg-[#FFFFFF]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>
                    </div>
                    <span className="font-semibold text-[#111827] text-[1rem] font-sans">Tutor IA PrepOAB</span>
                </div>
                <span className="text-[11px] text-[#9CA3AF] font-sans">Powered by Claude</span>
            </div>

            {/* Messages Area */}
            <div className="flex-1 bg-[#F9FAFB] p-4 flex flex-col gap-4 overflow-y-auto">

                {/* User Message */}
                <div className="flex justify-end w-full">
                    <div className="max-w-[75%] bg-[#F5F0FF] text-[#4C1D95] px-4 py-3 text-[14px] font-sans leading-[1.6] shadow-sm" style={{ borderRadius: '16px 4px 16px 16px' }}>
                        Por que a alternativa A está correta nessa questão sobre servidão?
                    </div>
                </div>

                {/* AI Message */}
                <div className="flex gap-3 max-w-[85%]">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-[#7C3AED] flex items-center justify-center text-white mt-1">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>
                    </div>
                    <div className="flex-1 flex flex-col gap-1">
                        <div className="bg-white border border-[#E5E7EB] px-4 py-3 text-[14px] text-[#1F2937] font-sans leading-[1.6] shadow-sm flex flex-col gap-3" style={{ borderRadius: '4px 16px 16px 16px' }}>
                            <p>A alternativa A está correta porque descreve com precisão os requisitos do Art. 1.378 do Código Civil. Veja o dispositivo exato:</p>

                            <div className="bg-[#FFFEF0] border-l-[4px] border-[#BFDF2A] px-4 py-3 font-serif text-[13px] rounded-r-[4px] leading-relaxed">
                                <strong>Art. 1.378 CC</strong> — A servidão proporciona utilidade para o prédio dominante, e grava o prédio serviente, que pertence a diverso dono.
                            </div>

                            <p>A FGV cobrou esse artigo 4 vezes nos últimos 8 exames, sempre focando na relação entre prédio dominante e serviente.</p>
                        </div>
                        <span className="text-[11px] text-[#9CA3AF] font-sans ml-1">Fontes: Art. 1.378 CC • FGV 43º, 41º, 39º, 37º Exame</span>
                    </div>
                </div>

                {/* AI Thinking State */}
                <div className="flex gap-3 max-w-[85%] mt-2">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-[#7C3AED] flex items-center justify-center text-white opacity-80">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] px-4 py-3 shadow-sm flex items-center gap-1.5 h-10 w-16" style={{ borderRadius: '4px 16px 16px 16px' }}>
                        <span className="w-2 h-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                        <span className="w-2 h-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                        <span className="w-2 h-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                </div>

            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-[#F3F4F6]">
                <div className="relative flex items-center">
                    <input
                        type="text"
                        placeholder="Pergunte sobre essa questão..."
                        className="w-full h-[48px] pl-4 pr-12 rounded-[12px] border border-[#E5E7EB] bg-white text-[14px] font-sans placeholder-[#9CA3AF] focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-all"
                    />
                    <button className="absolute right-2 w-8 h-8 rounded-full bg-[#7C3AED] hover:bg-[#6528D0] flex items-center justify-center text-white transition-colors cursor-pointer border-none shadow-sm">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};
