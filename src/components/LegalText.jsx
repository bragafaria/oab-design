import React from 'react';

export const LegalText = () => {
    return (
        <div className="flex flex-col gap-8 font-sans w-full">

            {/* 16a. Article Block */}
            <div className="w-full bg-[#FFFEF0] border-l-[4px] border-[#BFDF2A] rounded-r-[8px] p-5 md:p-6 shadow-sm flex flex-col gap-4 relative">

                <div className="absolute top-4 right-4 bg-[#FEF3C7] text-[#B45309] px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-widest border border-[#FDE68A]">
                    Atualizado pela Lei 15.240/2025
                </div>

                <div className="font-serif text-[16px] leading-[1.7] text-[#1F2937]">
                    <strong>Art. 186.</strong> Aquele que, por ação ou omissão voluntária, negligência ou imprudência, violar direito e causar dano a outrem, ainda que exclusivamente moral, comete ato ilícito.

                    <div className="pl-6 mt-3 relative">
                        <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#BFDF2A] rounded-full opacity-30" />
                        § 1º Não constituem atos ilícitos:

                        <div className="pl-12 mt-2 space-y-1">
                            <div>I — a legítima defesa;</div>
                            <div>II — o exercício regular de um direito reconhecido;</div>
                            <div>III — o estado de necessidade.</div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#FCD34D] border-opacity-30">
                    <span className="text-[11px] text-[#9CA3AF] uppercase font-bold tracking-widest">
                        Lei 10.406/2002 — Código Civil
                    </span>
                </div>
            </div>

            {/* 16b. Law Reference Chip */}
            <div className="flex flex-wrap gap-3">
                <div className="bg-[#BFDF2A] text-[#111827] px-2.5 py-1.5 rounded-[6px] text-[12px] font-bold uppercase tracking-wide flex items-center gap-1.5 shadow-sm border border-[#A8C620] cursor-pointer hover:bg-[#A8C620] transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /></svg>
                    Art. 186 CC
                </div>

                <div className="bg-[#E5E7EB] text-[#374151] px-2.5 py-1.5 rounded-[6px] text-[12px] font-bold uppercase tracking-wide flex items-center gap-1.5 shadow-sm border border-[#D1D5DB] cursor-pointer hover:bg-[#D1D5DB] transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>
                    Súmula 37 STJ
                </div>

                <div className="bg-[#F5F0FF] text-[#7C3AED] px-2.5 py-1.5 rounded-[6px] text-[12px] font-bold uppercase tracking-wide flex items-center gap-1.5 shadow-sm border border-[#EDE0FF] cursor-pointer hover:bg-[#EDE0FF] transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>
                    CF Art. 5º, X
                </div>
            </div>

        </div>
    );
};
