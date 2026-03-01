import React from 'react';
import { Button } from './Button';

export const PlanCards = () => {
    return (
        <div className="flex flex-col gap-8 font-sans w-full">

            <div className="flex w-full justify-center gap-6 flex-wrap lg:flex-nowrap">

                {/* 23a. Card 1 — Pro Mensal */}
                <div className="w-[340px] bg-white rounded-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-7 flex flex-col justify-between hover:border-[#D1D5DB] transition-colors relative">
                    <div className="absolute top-7 right-7">
                        <div className="bg-transparent text-[#9CA3AF] px-1.5 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-widest border border-transparent">MENSAL</div>
                    </div>

                    <div className="flex flex-col items-start gap-4 mb-8">
                        <div className="bg-[#BFDF2A] text-[#111827] px-2.5 py-1 rounded-[6px] text-[12px] font-bold uppercase tracking-widest leading-none border border-[#A8C620]">PRO</div>

                        <div className="flex items-end gap-1 mt-2">
                            <span className="text-[18px] font-bold text-[#374151] mb-1.5">R$</span>
                            <span className="text-[48px] font-extrabold text-[#111827] leading-none tracking-tight">79</span>
                            <span className="text-[14px] text-[#6B7280] mb-2 font-medium">/mês</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 mb-8 flex-1">
                        <PlanFeature text="Banco adaptativo de questões" />
                        <PlanFeature text="Tutor IA ilimitado" />
                        <PlanFeature text="Aulas M13" />
                        <PlanFeature text="Flashcards SM-2" />
                        <PlanFeature text="Simulados FGV" />
                        <PlanFeature text="Diagnóstico semanal" />
                    </div>

                    <Button variant="primary" className="w-full justify-center h-[52px] text-[16px]">Começar 7 dias grátis</Button>
                </div>

                {/* 23b. Card 2 — Pro Anual */}
                <div className="w-[340px] bg-white rounded-[20px] shadow-[0_8px_24px_rgba(124,58,237,0.15)] border-[2px] border-[#7C3AED] p-7 flex flex-col justify-between relative transform lg:scale-105 z-10">
                    <div className="absolute top-0 right-7 transform -translate-y-1/2">
                        <div className="bg-[#7C3AED] text-white px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-sm">MAIS POPULAR</div>
                    </div>

                    <div className="flex flex-col items-start gap-4 mb-6 mt-1">
                        <div className="flex gap-2 items-center w-full">
                            <h3 className="text-[20px] font-bold text-[#111827]">PRO Anual</h3>
                            <div className="bg-[#FEF2F2] text-[#B91C1C] px-1.5 py-0.5 rounded-[4px] text-[11px] font-bold uppercase tracking-widest border border-[#FECACA] ml-auto">
                                -51%
                            </div>
                        </div>

                        <div className="flex items-end gap-1 relative w-full mt-2">
                            <span className="text-[16px] text-[#9CA3AF] line-through absolute -top-5 left-1 font-bold">R$79</span>
                            <span className="text-[18px] font-bold text-[#7C3AED] mb-1.5">R$</span>
                            <span className="text-[48px] font-extrabold text-[#111827] leading-none tracking-tight">39</span>
                            <span className="text-[14px] text-[#6B7280] mb-2 font-medium">/mês</span>
                        </div>
                        <p className="text-[12px] text-[#6B7280] leading-tight">Cobrado anualmente (R$468)</p>
                    </div>

                    <div className="flex flex-col gap-3 mb-8 flex-1 border-t border-[#F3F4F6] pt-6">
                        <PlanFeature text="Todos os benefícios do PRO" highlighted />
                        <PlanFeature text="Economia de R$480/ano" highlightColor="text-[#166534]" bg="bg-[#DCFCE7]" />
                        <PlanFeature text="Garantia estendida de 30 dias" />
                        <PlanFeature text="E-book Planejamento OAB" />
                    </div>

                    <Button variant="secondary" className="w-full justify-center h-[52px] text-[16px] shadow-[0_4px_12px_rgba(124,58,237,0.25)] hover:shadow-[0_6px_16px_rgba(124,58,237,0.35)]">Assinar Pro Anual</Button>
                </div>

                {/* 23c. Card 3 — 2ª Fase VIP */}
                <div className="w-[340px] bg-white rounded-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] border-t-[4px] border-t-[#BFDF2A] p-7 flex flex-col justify-between hover:border-[#D1D5DB] transition-colors relative">
                    <div className="flex flex-col items-start gap-4 mb-8 mt-1">
                        <div className="bg-[#7C3AED] text-[#FFFFFF] px-2.5 py-1 rounded-[6px] text-[12px] font-bold uppercase tracking-widest leading-none shadow-sm">VIP 2ª FASE</div>

                        <div className="flex items-end gap-1 mt-2">
                            <span className="text-[18px] font-bold text-[#374151] mb-1.5">R$</span>
                            <span className="text-[48px] font-extrabold text-[#111827] leading-none tracking-tight">149</span>
                            <span className="text-[14px] text-[#6B7280] mb-2 font-medium">/mês</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 mb-8 flex-1">
                        <PlanFeature text="Correção de peças com Claude Opus" />
                        <PlanFeature text="Feedback nível banca examinadora" />
                        <PlanFeature text="Simulados semanais por área" />
                        <PlanFeature text="Suporte prioritário" />
                        <PlanFeature text="Banco de peças padrão FGV" />
                    </div>

                    <Button variant="ghost" className="w-full justify-center h-[52px] text-[16px] border border-[#E5E7EB]">Saiba mais</Button>
                </div>

            </div>

        </div>
    );
};

const PlanFeature = ({ text, highlighted, highlightColor = 'text-[#1F2937]', bg = 'bg-transparent' }) => {
    return (
        <div className={`flex items-start gap-3 w-full p-1.5 rounded-[6px] ${bg} ${highlighted ? 'bg-[#F9FAFB] border border-[#E5E7EB]' : ''}`}>
            <div className={`shrink-0 mt-0.5 w-[20px] flex justify-center text-[#22C55E]`}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <span className={`text-[14px] font-medium leading-[1.3] ${highlighted ? 'font-bold text-[#111827]' : highlightColor}`}>{text}</span>
        </div>
    )
}
