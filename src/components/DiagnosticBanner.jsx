import React from 'react';
import { Button } from './Button';

export const DiagnosticBanner = () => {
    return (
        <div className="w-full bg-[#FFFFFF] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6 flex items-center justify-between font-sans">
            <div className="flex flex-col gap-1 w-[280px]">
                <h3 className="text-[1.125rem] font-bold text-[#111827]">Diagnóstico de Prontidão</h3>
                <p className="text-[13px] text-[#6B7280]">Baseado nas últimas 3 semanas de estudo</p>
            </div>

            <div className="flex-1 px-8 flex flex-col gap-2 relative">
                <div className="w-full h-[16px] rounded-full overflow-hidden flex bg-[#F3F4F6] border border-[#E5E7EB] shadow-sm">
                    <div className="h-full bg-[#22C55E]" style={{ width: '15%' }} />
                    <div className="w-[2px] bg-white h-full" />
                    <div className="h-full bg-[#3B82F6]" style={{ width: '12%' }} />
                    <div className="w-[2px] bg-white h-full" />
                    <div className="h-full bg-[#7C3AED]" style={{ width: '25%' }} />
                    <div className="w-[2px] bg-white h-full" />
                    <div className="h-full bg-[#BFDF2A]" style={{ width: '18%' }} />
                    <div className="w-[2px] bg-white h-full" />
                    <div className="h-full bg-[#F59E0B]" style={{ width: '10%' }} />
                    <div className="w-[2px] bg-white h-full" />
                    <div className="h-full bg-[#F97316]" style={{ width: '8%' }} />
                    <div className="w-[2px] bg-white h-full" />
                    <div className="h-full bg-[#EF4444]" style={{ width: '12%' }} />
                </div>
                <div className="flex justify-between items-center px-1">
                    <span className="text-[12px] font-bold text-[#374151]">Prontidão Geral: 61%</span>
                </div>

                <p className="text-[14px] text-[#111827] leading-[1.6] max-w-[450px] mt-2">
                    Você está no caminho certo, mas <strong className="text-[#EF4444]">Direito Tributário</strong> e Empresarial precisam de atenção urgente.
                </p>
            </div>

            <div className="flex flex-col items-end gap-3 w-[200px]">
                <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end mr-1">
                        <span className="text-[10px] uppercase font-bold text-[#9CA3AF] tracking-widest leading-none mb-1 text-right">Prova em</span>
                        <span className="text-[14px] font-bold text-[#374151] leading-none mb-2 text-right">23 dias</span>
                        <span className="bg-[#FEF3C7] text-[#B45309] px-2 py-0.5 rounded-[4px] text-[10px] font-bold whitespace-nowrap">MÉDIO</span>
                    </div>
                    <div className="w-16 h-16 relative">
                        <svg className="w-full h-full transform -rotate-[135deg]" viewBox="0 0 100 100">
                            <circle className="text-[#F3F4F6]" strokeWidth="8" stroke="currentColor" fill="transparent" strokeDasharray={`${Math.PI * 46 * 0.75}`} strokeLinecap="round" r="46" cx="50" cy="50" />
                            <circle className="text-[#F59E0B]" strokeWidth="8" strokeDasharray={`${Math.PI * 46 * 0.75}`} strokeDashoffset={`${(Math.PI * 46 * 0.75) * (1 - 0.61)}`} strokeLinecap="round" stroke="currentColor" fill="transparent" r="46" cx="50" cy="50" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[16px] font-bold text-[#111827]">61<span className="text-xs text-neutral-500">%</span></span>
                        </div>
                    </div>
                </div>

                <Button variant="primary" size="sm" className="w-full justify-center text-[13px]">Ver Plano de Estudos</Button>
            </div>

        </div>
    );
};
