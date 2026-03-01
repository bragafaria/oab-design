import React from 'react';
import { Button } from './Button';

export const EmptyStates = () => {
    return (
        <div className="flex flex-col gap-12 font-sans w-full">

            {/* 25a. Empty States */}
            <div className="w-full flex justify-center gap-6 flex-wrap">

                <div className="w-[280px] bg-white rounded-[16px] p-8 shadow-sm border border-[#E5E7EB] flex flex-col items-center text-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#9CA3AF] mb-2">
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                    </div>
                    <h4 className="text-[1.125rem] font-bold text-[#111827] leading-tight">Nenhuma questão respondida ainda</h4>
                    <p className="text-[13px] text-[#6B7280] leading-[1.6]">Comece respondendo questões para ver seu histórico de desempenho.</p>
                    <Button variant="primary" className="mt-2 text-[13px] w-full justify-center">Iniciar Questões</Button>
                </div>

                <div className="w-[280px] bg-white rounded-[16px] p-8 shadow-sm border border-[#E5E7EB] flex flex-col items-center text-center gap-4 relative">
                    <div className="w-16 h-16 rounded-full bg-[#F5F0FF] flex items-center justify-center text-[#7C3AED] mb-2 border border-[#EDE0FF]">
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                    </div>
                    <div className="absolute top-[80px] right-[70px] bg-[#22C55E] text-white rounded-full p-1 border-2 border-white shadow-sm">
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </div>
                    <h4 className="text-[1.125rem] font-bold text-[#111827] leading-tight mt-2">Sem flashcards pendentes</h4>
                    <p className="text-[13px] text-[#6B7280] leading-[1.6]">Ótimo trabalho! Você zerou suas revisões hoje. Volte amanhã.</p>
                </div>

                <div className="w-[280px] bg-white rounded-[16px] p-8 shadow-sm border border-[#E5E7EB] flex flex-col items-center text-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#9CA3AF] mb-2">
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                    </div>
                    <h4 className="text-[1.125rem] font-bold text-[#111827] leading-tight">Nenhum simulado completado</h4>
                    <p className="text-[13px] text-[#6B7280] leading-[1.6]">Complete seu primeiro diagnóstico para ver a análise de prontidão.</p>
                    <Button variant="secondary" className="mt-2 text-[13px] w-full justify-center">Gerar Simulado</Button>
                </div>

            </div>

            {/* 25b. Skeleton Loaders */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-8 flex flex-col gap-8">

                <div className="flex gap-4">
                    {/* Card Skeleton */}
                    <div className="w-[280px] h-[200px] bg-white border border-[#E5E7EB] rounded-[16px] p-6 shadow-sm flex flex-col gap-4">
                        <div className="w-[40px] h-[40px] rounded-full bg-[#F3F4F6] animate-pulse" />
                        <div className="flex-1 flex flex-col gap-3 justify-center">
                            <div className="w-[80%] h-[12px] rounded-[4px] bg-[#F3F4F6] animate-pulse" />
                            <div className="w-[50%] h-[12px] rounded-[4px] bg-[#F3F4F6] animate-pulse" />
                        </div>
                        <div className="w-[100%] h-[36px] rounded-[8px] bg-[#F3F4F6] animate-pulse mt-auto" />
                    </div>

                    {/* Stats Row Skeleton */}
                    <div className="flex-1 flex gap-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex-1 bg-white border border-[#E5E7EB] rounded-[16px] p-5 shadow-sm flex flex-col justify-between">
                                <div className="w-[60%] h-[12px] rounded-[4px] bg-[#F3F4F6] animate-pulse mb-4" />
                                <div className="w-[40%] h-[32px] rounded-[8px] bg-[#F3F4F6] animate-pulse" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* List Skeleton */}
                <div className="w-full flex flex-col gap-0 border border-[#E5E7EB] rounded-[12px] overflow-hidden">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="w-full flex items-center gap-4 p-4 border-b border-[#F3F4F6]">
                            <div className="w-[40px] h-[40px] rounded-full bg-[#F3F4F6] animate-pulse shrink-0" />
                            <div className="flex-1 flex flex-col gap-2">
                                <div className="w-[30%] h-[12px] rounded-[4px] bg-[#E5E7EB] animate-pulse" />
                                <div className="w-[70%] h-[12px] rounded-[4px] bg-[#F3F4F6] animate-pulse" />
                            </div>
                        </div>
                    ))}
                </div>

            </div>

        </div>
    );
};
