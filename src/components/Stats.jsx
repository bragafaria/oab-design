import React from 'react';
import { ScoreRing } from './ScoreRing';
import { ProgressBar } from './ProgressBar';

export const StatsCards = () => {
    return (
        <div className="flex flex-col gap-8 font-sans">

            {/* 13a. KPI Stats Cards */}
            <div className="grid grid-cols-4 gap-4 w-full">

                {/* Card 1 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-5 flex flex-col justify-between">
                    <div>
                        <span className="text-[13px] font-bold text-[#6B7280] uppercase tracking-widest block mb-2">Questões Respondidas</span>
                        <div className="flex items-end gap-2 mb-1">
                            <span className="text-[32px] font-bold text-[#111827] leading-none">1.247</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <span className="text-[12px] text-[#22C55E] font-bold flex items-center bg-[#DCFCE7] px-1.5 py-0.5 rounded-[4px]">
                                <svg className="w-3 h-3 mr-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m18 15-6-6-6 6" /></svg>
                                +89
                            </span>
                            <span className="text-[12px] text-[#6B7280]">esta semana</span>
                        </div>
                        {/* Sparkline placeholder */}
                        <div className="flex items-end h-8 gap-1 pt-1 opacity-70">
                            {[4, 7, 3, 5, 8, 12, 9].map((h, i) => (
                                <div key={i} className="flex-1 bg-[#BFDF2A] rounded-t-sm" style={{ height: `${(h / 12) * 100}%` }} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-5 flex flex-col justify-between">
                    <div>
                        <span className="text-[13px] font-bold text-[#6B7280] uppercase tracking-widest block mb-2">Taxa de Acertos</span>
                        <div className="flex items-end gap-2 mb-1">
                            <span className="text-[32px] font-bold text-[#F59E0B] leading-none">68%</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[12px] text-[#6B7280]">meta: 70%</span>
                        </div>
                        <div className="relative">
                            <ProgressBar value={68} variant="warning" className="h-[6px]" />
                            <div className="absolute top-[-2px] bottom-[-2px] w-[2px] bg-[#111827] z-10" style={{ left: '70%' }} />
                        </div>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-5 flex flex-col justify-between">
                    <div>
                        <span className="text-[13px] font-bold text-[#6B7280] uppercase tracking-widest block mb-2">Flashcards Dominados</span>
                        <div className="flex justify-between items-start">
                            <div className="flex items-end gap-2 mb-1">
                                <span className="text-[32px] font-bold text-[#111827] leading-none">342</span>
                            </div>
                            <div className="relative w-12 h-12">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                    <circle className="text-[#F3F4F6]" strokeWidth="12" stroke="currentColor" fill="transparent" r="44" cx="50" cy="50" />
                                    <circle className="text-[#7C3AED]" strokeWidth="12" strokeDasharray={`${2 * Math.PI * 44}`} strokeDashoffset={`${2 * Math.PI * 44 * (1 - 0.59)}`} strokeLinecap="round" stroke="currentColor" fill="transparent" r="44" cx="50" cy="50" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <span className="text-[12px] text-[#6B7280]">de 580 total</span>
                </div>

                {/* Card 4 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-5 flex flex-col justify-between">
                    <div>
                        <span className="text-[13px] font-bold text-[#6B7280] uppercase tracking-widest block mb-2">Sequência de Estudos</span>
                        <div className="flex items-end gap-2 mb-1">
                            <span className="text-[32px] font-extrabold text-[#F97316] leading-none flex items-center gap-1">
                                <span className="text-[28px]">🔥</span> 12
                            </span>
                        </div>
                    </div>
                    <div>
                        <span className="text-[12px] text-[#6B7280] block mb-2">dias consecutivos</span>
                        <div className="flex gap-1">
                            {[...Array(7)].map((_, i) => (
                                <div key={i} className={`w-3 h-3 rounded-full ${i < 4 ? 'bg-[#BFDF2A]' : i === 4 ? 'border-2 border-[#BFDF2A]' : 'bg-[#E5E7EB]'}`} />
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* 13b. Score Progress Ring */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-8 flex items-end justify-around">
                <ScoreRing score={28} size="sm" label="Crítico (sm)" />
                <ScoreRing score={42} size="md" label="Atenção (md)" />
                <ScoreRing score={68} size="lg" label="Bom (lg)" />
                <ScoreRing score={85} size="xl" label="Excelente (xl)" />
            </div>

            {/* 13c. Horizontal Progress Bars */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-8">
                <div className="flex flex-col gap-6">
                    <ProgressRow label="Ética e Estatuto" value={91} color="bg-[#22C55E]" status="Dominando" />
                    <ProgressRow label="Dir. Constitucional" value={74} color="bg-[#BFDF2A]" status="Bom" />
                    <ProgressRow label="Dir. Civil" value={58} color="bg-[#F59E0B]" status="Médio" />
                    <ProgressRow label="Dir. Penal" value={41} color="bg-[#F97316]" status="Atenção" />
                    <ProgressRow label="Dir. Tributário" value={23} color="bg-[#EF4444]" status="Crítico" />
                </div>
            </div>

        </div>
    );
};

const ProgressRow = ({ label, value, color, status }) => {
    return (
        <div className="flex items-center gap-4 text-sans">
            <div className="w-[160px] font-medium text-[#374151] text-[14px]">
                {label}
            </div>
            <div className="flex-1 h-[8px] bg-[#F3F4F6] rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${color}`}
                    style={{ width: `${value}%` }}
                />
            </div>
            <div className="w-[140px] text-right font-medium text-[14px] flex justify-end items-center gap-2">
                <span className="text-[#111827]">{value}%</span>
                <span className="text-[#9CA3AF]"> — {status}</span>
            </div>
        </div>
    )
}
