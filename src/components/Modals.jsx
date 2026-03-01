import React from 'react';
import { Button } from './Button';

export const Modals = () => {
    return (
        <div className="flex flex-col gap-8 font-sans w-full">

            {/* 18a. Confirmation Modal */}
            <div className="w-full bg-[#111827]/30 flex items-center justify-center p-8 rounded-[16px]">
                <div className="w-[400px] bg-white rounded-[20px] shadow-[0_20px_25px_-5px_transparent,_0_8px_10px_-6px_transparent] border border-[#E5E7EB] overflow-hidden flex flex-col pointer-events-auto">

                    <div className="flex items-center justify-between px-6 py-5 border-b border-[#F3F4F6]">
                        <h3 className="text-[1.25rem] font-bold text-[#111827]">Encerrar Simulado?</h3>
                        <button className="text-[#9CA3AF] hover:text-[#374151] transition-colors border-none bg-transparent cursor-pointer">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </button>
                    </div>

                    <div className="px-6 py-8 flex flex-col items-center gap-4 text-center">
                        <div className="w-[64px] h-[64px] rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#F59E0B] mb-2 shadow-sm border border-[#FDE68A]">
                            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                        </div>
                        <p className="text-[14px] text-[#374151] leading-[1.6]">
                            Você tem <strong className="text-[#EF4444]">28 questões</strong> sem resposta.
                            Tem certeza que deseja encerrar o simulado agora?
                        </p>
                    </div>

                    <div className="flex items-center justify-end px-6 py-4 border-t border-[#F3F4F6] bg-[#F9FAFB] gap-3">
                        <Button variant="ghost">Continuar Prova</Button>
                        <Button variant="danger">Encerrar Prova</Button>
                    </div>

                </div>
            </div>

            {/* 18b. Score Reveal Modal */}
            <div className="w-full bg-[#111827]/30 flex items-center justify-center p-8 rounded-[16px]">
                <div className="w-[560px] bg-white rounded-[20px] shadow-[0_20px_25px_-5px_transparent,_0_8px_10px_-6px_transparent] border border-[#E5E7EB] overflow-hidden flex flex-col pointer-events-auto relative">

                    {/* Confetti Header */}
                    <div className="h-[120px] bg-gradient-to-tr from-[#A8C620] to-[#CFEC3E] w-full relative overflow-hidden flex items-end justify-center pb-8 border-b-4 border-[#87A018]">
                        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                        <h2 className="text-[28px] font-extrabold text-[#111827] z-10 drop-shadow-sm">Parabéns!</h2>

                        <div className="absolute top-[40px] w-[80px] h-[80px] bg-white rounded-full shadow-lg border-4 border-[#BFDF2A] flex items-center justify-center text-[40px] z-20 translate-y-1/2">
                            🎉
                        </div>
                    </div>

                    <div className="px-10 pt-[60px] pb-8 flex flex-col items-center text-center">
                        <div className="text-[48px] font-bold text-[#7C3AED] leading-none mb-2">74%</div>
                        <div className="text-[18px] font-bold text-[#15803D] uppercase tracking-wide mb-8">Aprovado na 1ª Fase!</div>

                        <div className="grid grid-cols-3 gap-4 w-full mb-8">
                            <div className="bg-[#F0FDF4] border border-[#86EFAC] rounded-[10px] p-3">
                                <div className="text-[20px] font-bold text-[#166534]">52</div>
                                <div className="text-[12px] text-[#15803D] uppercase tracking-widest font-semibold">acertos</div>
                            </div>
                            <div className="bg-[#FEE2E2] border border-[#FCA5A5] rounded-[10px] p-3">
                                <div className="text-[20px] font-bold text-[#991B1B]">28</div>
                                <div className="text-[12px] text-[#B91C1C] uppercase tracking-widest font-semibold">erros</div>
                            </div>
                            <div className="bg-[#F3F4F6] border border-[#D1D5DB] rounded-[10px] p-3">
                                <div className="text-[20px] font-bold text-[#374151]">3h 12m</div>
                                <div className="text-[12px] text-[#4B5563] uppercase tracking-widest font-semibold">tempo</div>
                            </div>
                        </div>

                        <div className="w-full relative mb-8">
                            <div className="h-[2px] w-full bg-[#E5E7EB] absolute top-1/2 -translate-y-1/2" />
                            <div className="absolute w-[2px] h-[16px] bg-[#111827] left-1/2 top-1/2 -translate-y-1/2 z-10" />

                            <div className="h-[12px] w-full bg-[#F3F4F6] rounded-full overflow-hidden absolute top-1/2 -translate-y-1/2 shadow-inner border border-[#E5E7EB]">
                                <div className="h-full bg-[#BFDF2A]" style={{ width: '74%' }} />
                            </div>

                            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[11px] font-bold text-[#6B7280] uppercase">Mínimo (50%)</span>
                        </div>

                        <div className="flex gap-4 w-full pt-4 border-t border-[#F3F4F6]">
                            <Button variant="secondary" className="flex-1">Análise Detalhada</Button>
                            <Button variant="primary" className="flex-1">Compartilhar Resultado</Button>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
};
