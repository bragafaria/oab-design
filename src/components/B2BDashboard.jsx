import React from 'react';
import { Button } from './Button';
import { Badge } from './Badge';

export const B2BDashboard = () => {
    return (
        <div className="flex flex-col gap-8 font-sans w-full">

            {/* 24a. Institution Stats Panel */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-[1.125rem] font-bold text-[#111827] mb-1">Faculdade Exemplo — Turma Formandos 2025</h3>
                        <span className="text-[13px] text-[#6B7280]">Semana atual: 10-16 Fev</span>
                    </div>
                    <Button variant="ghost" size="sm">Ver Relatório Completo</Button>
                </div>

                <div className="grid grid-cols-4 divide-x divide-[#E5E7EB] border-t border-[#F3F4F6] pt-6">
                    <div className="px-6 first:pl-0 flex flex-col justify-center">
                        <span className="text-[12px] font-bold text-[#6B7280] uppercase tracking-widest mb-2">Alunos Ativos</span>
                        <div className="text-[24px] font-extrabold text-[#111827] leading-none mb-1">67<span className="text-[16px] text-[#9CA3AF] font-medium ml-1">/89</span></div>
                        <span className="text-[12px] text-[#374151]">75% da turma</span>
                    </div>
                    <div className="px-6 flex flex-col justify-center">
                        <span className="text-[12px] font-bold text-[#6B7280] uppercase tracking-widest mb-2">Taxa Média</span>
                        <div className="text-[24px] font-extrabold text-[#F59E0B] leading-none mb-1">63%</div>
                        <div className="flex items-center gap-1 text-[12px] text-[#22C55E] font-medium mt-0.5">
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m18 15-6-6-6 6" /></svg>
                            +4% vs semana passada
                        </div>
                    </div>
                    <div className="px-6 flex flex-col justify-center">
                        <span className="text-[12px] font-bold text-[#6B7280] uppercase tracking-widest mb-2">Flashcards (Total)</span>
                        <div className="text-[24px] font-extrabold text-[#111827] leading-none mb-1">2.847</div>
                        <span className="text-[12px] text-[#374151]">esta semana</span>
                    </div>
                    <div className="px-6 flex flex-col justify-center">
                        <span className="text-[12px] font-bold text-[#6B7280] uppercase tracking-widest mb-2">Prontidão Média</span>
                        <div className="flex items-baseline gap-2 mb-2">
                            <div className="text-[24px] font-extrabold text-[#111827] leading-none">58%</div>
                            <span className="text-[11px] font-bold bg-[#FDE68A] text-[#92400E] px-1.5 py-0.5 rounded-[4px] uppercase tracking-widest">Atenção</span>
                        </div>
                        <div className="w-full h-[6px] rounded-full overflow-hidden flex bg-[#F3F4F6]">
                            <div className="h-full bg-[#22C55E]" style={{ width: '20%' }} />
                            <div className="w-[1px] bg-white h-full" />
                            <div className="h-full bg-[#F59E0B]" style={{ width: '38%' }} />
                            <div className="w-[1px] bg-white h-full" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 24c. Weekly Report Card (Automated) */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6 lg:w-[800px]">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#F3F4F6]">
                    <h3 className="text-[1.125rem] font-bold text-[#111827] flex items-center gap-2">
                        <span>📊</span> Relatório Semanal IA — 10-16 Fev
                    </h3>
                    <span className="text-[11px] text-[#9CA3AF] bg-[#F9FAFB] px-2 py-1 rounded-[4px] border border-[#E5E7EB] font-mono tracking-tighter">Gerado automaticamente</span>
                </div>

                <div className="flex flex-col gap-4">

                    <div className="bg-[#F0FDF4] border-l-[4px] border-[#22C55E] rounded-r-[8px] p-4 flex gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                        <div className="shrink-0 text-[#22C55E] mt-0.5">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        </div>
                        <div>
                            <h4 className="text-[14px] font-bold text-[#166534] mb-1 leading-tight">Ponto Forte: Ética e Estatuto</h4>
                            <p className="text-[13px] text-[#14532D] leading-[1.6]">A turma atingiu <strong className="font-extrabold text-[#166534]">84% de acertos</strong>, acima da meta institucional de 80% e apresentando o melhor desempenho do semestre.</p>
                        </div>
                    </div>

                    <div className="bg-[#FEE2E2] border-l-[4px] border-[#EF4444] rounded-r-[8px] p-4 flex gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                        <div className="shrink-0 text-[#EF4444] mt-0.5">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </div>
                        <div>
                            <h4 className="text-[14px] font-bold text-[#991B1B] mb-1 leading-tight">Gap Crítico: Direito Tributário</h4>
                            <p className="text-[13px] text-[#7F1D1D] leading-[1.6]">Apenas 34% de taxa de acerto. Há <strong className="font-extrabold text-[#991B1B]">12 alunos</strong> com taxa abaixo de 40%. O subtópico com maior dificuldade é "Impostos de Competência da União".</p>
                        </div>
                    </div>

                    <div className="bg-[#FFFEF0] border-l-[4px] border-[#F59E0B] rounded-r-[8px] p-4 flex gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)] relative">
                        <div className="shrink-0 text-[#22C55E] -mt-1 -ml-1">
                            <span className="text-[24px]">💡</span>
                        </div>
                        <div>
                            <h4 className="text-[14px] font-bold text-[#92400E] mb-1 leading-tight">Ação Recomendada pela IA</h4>
                            <p className="text-[13px] text-[#78350F] leading-[1.6]">Agendar simulado focado em Dir. Tributário e Empresarial (<strong className="font-bold underline cursor-pointer hover:text-[#B45309]">Gerar simulado adaptativo agora ▾</strong>) ou promover sessão de revisão com a turma antes de sexta-feira.</p>
                        </div>
                    </div>

                </div>

                <div className="mt-6 pt-4 border-t border-[#F3F4F6] flex justify-between items-center text-[13px]">
                    <span className="text-[#9CA3AF]">Próximo relatório em 7 dias</span>
                    <span className="text-[#7C3AED] font-semibold hover:underline cursor-pointer">Acessar dashboard analítico</span>
                </div>
            </div>

            {/* 24b. Student List Row (Professor Panel) */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] overflow-hidden">
                <div className="px-6 py-4 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                    <h3 className="text-[14px] font-bold text-[#111827]">Desempenho Individual dos Alunos</h3>
                    <div className="flex gap-2">
                        <div className="bg-white px-3 py-1.5 border border-[#D1D5DB] rounded-[6px] text-[12px] font-bold text-[#374151] cursor-pointer flex items-center gap-1.5 shadow-sm">
                            Filtrar por Status <span className="text-[8px] ml-1">▼</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col divide-y divide-[#F3F4F6]">
                    <StudentRow name="Camila Soares" last="hoje" rate={76} tag="No caminho" bg="bg-[#DCFCE7]" tc="text-[#166534]" />
                    <StudentRow name="João Pedro Alves" last="ontem" rate={68} />
                    <StudentRow name="Rafael Oliveira" last="ontem" rate={61} />
                    <StudentRow
                        name="Mariana Dias"
                        last="4 dias atrás"
                        rate={42}
                        warning
                        tag="Intervenção recomendada"
                        bg="bg-[#FEF2F2]"
                        tc="text-[#991B1B]"
                        brd="border-l-[4px] border-l-[#EF4444]"
                    />
                </div>
                <div className="p-4 flex justify-center bg-[#F9FAFB] border-t border-[#E5E7EB]">
                    <Button variant="ghost" size="sm">Carregar mais alunos</Button>
                </div>
            </div>

        </div>
    );
};

const StudentRow = ({ name, last, rate, warning, tag, bg, tc, brd = '' }) => {

    // Sub-bar colors
    const colors = [
        rate > 70 ? 'bg-[#22C55E]' : rate > 50 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]',
        rate > 65 ? 'bg-[#22C55E]' : rate > 45 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]',
        rate > 75 ? 'bg-[#22C55E]' : rate > 55 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]',
        rate > 60 ? 'bg-[#22C55E]' : rate > 40 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]',
        rate > 80 ? 'bg-[#22C55E]' : rate > 60 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
    ];

    return (
        <div className={`flex items-center justify-between p-4 hover:bg-[#F9FAFB] transition-colors relative bg-white ${brd}`}>
            <div className={`flex items-center gap-3 w-[220px] ${!brd ? 'pl-2' : ''}`}>
                <div className="w-[36px] h-[36px] bg-[#E5E7EB] rounded-full flex items-center justify-center font-bold text-[#6B7280] text-[14px]">
                    {name.charAt(0)}{name.split(' ')[1].charAt(0)}
                </div>
                <div className="flex flex-col">
                    <span className="font-bold text-[14px] text-[#111827]">{name}</span>
                    <span className="text-[12px] text-[#9CA3AF]">Último acesso: {last}</span>
                </div>
            </div>

            <div className="flex-1 px-8 flex flex-col justify-center items-center">
                <div className="flex gap-1.5 mb-1.5 opacity-80">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                        <div key={i} className={`w-[24px] h-[6px] rounded-[2px] ${colors[i]} relative group cursor-help`} />
                    ))}
                </div>
                <span className="text-[10px] text-[#9CA3AF] font-bold uppercase tracking-widest">Top 5 Disciplinas</span>
            </div>

            <div className="flex items-center gap-6 justify-end w-[320px]">

                <div className="flex items-center gap-2 w-[50px]">
                    <span className={`text-[16px] font-black ${rate < 50 ? 'text-[#EF4444]' : rate < 70 ? 'text-[#F59E0B]' : 'text-[#22C55E]'}`}>
                        {rate}%
                    </span>
                </div>

                <div className="w-[180px] flex justify-end">
                    {tag && (
                        <div className={`px-2 py-1 flex items-center gap-1.5 rounded-[4px] text-[11px] font-bold uppercase tracking-widest border border-black/5 ${bg} ${tc}`}>
                            {warning ? <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg> : <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
                            {tag}
                        </div>
                    )}
                </div>

                <span className="text-[#6B7280] hover:text-[#7C3AED] hover:bg-[#F5F0FF] px-3 py-1.5 rounded-[6px] text-[13px] font-medium transition-all cursor-pointer">Perfil</span>
            </div>
        </div>
    )
}
