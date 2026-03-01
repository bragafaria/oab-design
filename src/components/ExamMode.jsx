import React from 'react';
import { Button } from './Button';

export const ExamMode = () => {
    return (
        <div className="w-full font-sans">

            {/* 12a. Exam Topbar */}
            <div className="w-full h-[64px] bg-white border-b border-[#F3F4F6] shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-center px-6 justify-between mb-8 z-[200]">
                <div className="flex items-center text-[#111827] font-semibold text-[16px]">
                    46º Exame OAB — Simulado
                </div>

                <div className="bg-[#F3F4F6] px-4 py-1 rounded-[8px] flex items-center justify-center font-mono text-[20px] font-bold text-[#22C55E]">
                    02:47:33
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-[#6B7280] font-medium text-[14px]">Questão 23/80</span>
                    <Button variant="ghost" size="sm">Pausar</Button>
                    <Button variant="danger" size="sm">Encerrar Prova</Button>
                </div>
            </div>

            <div className="flex gap-8">
                {/* 12b. Navigation Panel */}
                <div className="w-[280px] shrink-0 bg-white rounded-[16px] border border-[#F3F4F6] p-4 shadow-sm h-fit">
                    <div className="flex justify-between items-center mb-4">
                        <span className="font-semibold text-[#111827]">Navegação</span>
                        <span className="text-[#9CA3AF] text-[12px] uppercase tracking-widest font-semibold">Ir para</span>
                    </div>

                    <div className="grid grid-cols-5 gap-1 mb-6">
                        {Array.from({ length: 20 }).map((_, i) => {
                            let cellState = 'answered';
                            if (i === 18) cellState = 'flagged';
                            if (i === 19) cellState = 'current';

                            const states = {
                                answered: 'bg-[#BFDF2A] text-[#111827] cursor-pointer hover:brightness-95',
                                flagged: 'bg-[#FEF9C3] text-[#B45309] cursor-pointer hover:brightness-95',
                                current: 'bg-white border-2 border-[#7C3AED] text-[#7C3AED] cursor-default',
                                unanswered: 'bg-[#F3F4F6] text-[#9CA3AF] cursor-pointer hover:bg-[#E5E7EB]'
                            };

                            return (
                                <button
                                    key={i}
                                    className={`w-[36px] h-[36px] rounded-[8px] flex items-center justify-center font-medium text-[14px] transition-all border-none ${states[cellState]}`}
                                >
                                    {cellState === 'flagged' ? (
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" x2="4" y1="22" y2="15" /></svg>
                                    ) : (
                                        i + 1
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex flex-col gap-2 text-[12px] text-[#6B7280]">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-[3px] bg-[#BFDF2A]" /> Respondida</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-[3px] bg-[#FEF9C3]" /> Marcada</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-[3px] border-2 border-[#7C3AED] bg-white" /> Atual</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-[3px] bg-[#F3F4F6]" /> Sem resposta</div>
                    </div>
                </div>

                {/* 12c. Results Summary */}
                <div className="flex-1 bg-white rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.1)] p-8 border border-[#E5E7EB]">
                    <div className="text-center mb-6 border-b border-[#F3F4F6] pb-6">
                        <span className="text-[#6B7280] font-sans font-medium mb-1 block">46º Exame — 1ª Fase</span>
                        <h2 className="text-[#111827] text-[24px] font-bold font-sans">Resultado do Simulado</h2>

                        <div className="mt-8 mb-6">
                            <div className="text-[48px] font-bold text-[#111827] leading-none mb-2">52/80 questões</div>
                            <div className="text-[18px] text-[#6B7280] font-medium">65% de aproveitamento</div>
                        </div>

                        <div className="inline-flex items-center gap-2 bg-[#DCFCE7] text-[#15803D] px-4 py-2 rounded-full font-bold text-[16px]">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            APROVADO
                        </div>
                        <p className="mt-4 text-[#166534] font-medium">Parabéns! Você alcançou a pontuação mínima para a 2ª fase.</p>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-8">
                        <div className="bg-[#F9FAFB] rounded-[12px] p-4 text-center border border-[#E5E7EB]">
                            <div className="text-[12px] text-[#6B7280] uppercase tracking-widest font-semibold mb-1">Acertos</div>
                            <div className="text-[28px] font-bold text-[#22C55E]">52</div>
                        </div>
                        <div className="bg-[#F9FAFB] rounded-[12px] p-4 text-center border border-[#E5E7EB]">
                            <div className="text-[12px] text-[#6B7280] uppercase tracking-widest font-semibold mb-1">Erros</div>
                            <div className="text-[28px] font-bold text-[#EF4444]">28</div>
                        </div>
                        <div className="bg-[#F9FAFB] rounded-[12px] p-4 text-center border border-[#E5E7EB]">
                            <div className="text-[12px] text-[#6B7280] uppercase tracking-widest font-semibold mb-1">Em branco</div>
                            <div className="text-[28px] font-bold text-[#9CA3AF]">0</div>
                        </div>
                        <div className="bg-[#F9FAFB] rounded-[12px] p-4 text-center border border-[#E5E7EB]">
                            <div className="text-[12px] text-[#6B7280] uppercase tracking-widest font-semibold mb-1">Tempo</div>
                            <div className="text-[24px] font-bold text-[#111827] leading-[1.3]">3h12m</div>
                        </div>
                    </div>

                    <div className="space-y-4 mb-8">
                        <ResultRow title="Ética e Estatuto" correct={7} total={8} percent={87} />
                        <ResultRow title="Dir. Constitucional" correct={5} total={7} percent={71} />
                        <ResultRow title="Dir. Civil" correct={6} total={7} percent={85} />
                        <ResultRow title="Dir. Penal" correct={5} total={6} percent={83} />
                        <ResultRow title="Dir. Processo Civil" correct={4} total={6} percent={66} />
                    </div>

                    <div className="flex justify-end gap-4 border-t border-[#F3F4F6] pt-6">
                        <Button variant="secondary">Ver Gabarito Detalhado</Button>
                        <Button variant="primary">Refazer Erradas</Button>
                    </div>

                </div>

            </div>
        </div>
    );
};

const ResultRow = ({ title, correct, total, percent }) => {
    return (
        <div className="flex items-center gap-4 text-[14px]">
            <div className="w-[180px] font-medium text-[#374151]">{title}</div>
            <div className="w-[60px] font-semibold text-[#6B7280] text-right">{correct}/{total}</div>
            <div className="flex-1 h-[8px] bg-[#E5E7EB] rounded-full overflow-hidden">
                <div
                    className="h-full bg-[#7C3AED] rounded-full"
                    style={{ width: `${percent}%` }}
                />
            </div>
            <div className="w-[40px] text-right text-[#9CA3AF] text-[13px]">{percent}%</div>
        </div>
    )
}
