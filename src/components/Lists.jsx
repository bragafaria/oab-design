import React from 'react';
import { Button } from './Button';
import { Badge } from './Badge';

export const Lists = () => {
    return (
        <div className="flex flex-col gap-8 font-sans w-full">

            {/* 19a. Performance Table */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] overflow-hidden">
                <div className="overflow-x-auto w-full max-w-full block">
                    <table className="w-full min-w-[700px] border-collapse bg-white text-left text-[14px]">
                        <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                            <tr>
                                <th scope="col" className="px-6 py-4 font-semibold text-[#374151]">Disciplina</th>
                                <th scope="col" className="px-6 py-4 font-semibold text-[#374151]">Questões</th>
                                <th scope="col" className="px-6 py-4 font-semibold text-[#374151]">Acertos</th>
                                <th scope="col" className="px-6 py-4 font-semibold text-[#374151]">Taxa</th>
                                <th scope="col" className="px-6 py-4 font-semibold text-[#374151]">Vs. Última Semana</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F3F4F6] border-b border-[#F3F4F6]">
                            <TableRow discipline="Ética e Estatuto" questions={89} correct={81} rate={91} vs="+3%" trend="up" color="bg-[#22C55E]" />
                            <TableRow discipline="Direito Civil" questions={124} correct={72} rate={58} vs="-2%" trend="down" color="bg-[#F59E0B]" />
                            <TableRow discipline="Dir. Constitucional" questions={98} correct={73} rate={74} vs="+5%" trend="up" color="bg-[#BFDF2A]" />
                            <TableRow discipline="Direito Penal" questions={87} correct={36} rate={41} vs="+1%" trend="up" color="bg-[#F97316]" />
                            <TableRow discipline="Dir. Tributário" questions={45} correct={10} rate={22} vs="-4%" trend="down" color="bg-[#EF4444]" />
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-3 border-t border-[#E5E7EB] bg-white flex items-center justify-between text-[13px] text-[#6B7280]">
                    <span>Mostrando 1-5 de 20 disciplinas</span>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm" disabled>Anterior</Button>
                        <Button variant="ghost" size="sm">Próxima</Button>
                    </div>
                </div>
            </div>

            {/* 19b. Question History List */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6 lg:w-[60%]">
                <h3 className="text-[1.125rem] font-bold text-[#111827] mb-4">Histórico Recente</h3>
                <div className="flex flex-col divide-y divide-[#F3F4F6] border-t border-[#F3F4F6] border-b">

                    <div className="py-4 flex gap-4 items-start hover:bg-[#F9FAFB] transition-colors -mx-6 px-6 cursor-pointer">
                        <span className="text-[12px] text-[#9CA3AF] font-bold mt-0.5 w-[30px]">#21</span>
                        <div className="flex-1 flex flex-col gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="info">Dir. Civil</Badge>
                                <Badge variant="warning">Médio</Badge>
                            </div>
                            <p className="text-[14px] text-[#374151] line-clamp-2 leading-[1.6]">
                                Em se tratando de responsabilidade civil extracontratual, os juros moratórios fluem a partir do(a):
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                                <div className="bg-[#DCFCE7] text-[#15803D] px-2 py-0.5 rounded-[4px] text-[11px] font-bold flex items-center gap-1 shadow-sm border border-[#86EFAC]">
                                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    Certo
                                </div>
                                <span className="text-[12px] text-[#9CA3AF] hover:text-[#7C3AED] transition-colors cursor-pointer ml-4">Revisar questão</span>
                            </div>
                        </div>
                    </div>

                    <div className="py-4 flex gap-4 items-start hover:bg-[#F9FAFB] transition-colors -mx-6 px-6 cursor-pointer bg-[#FEF2F2]">
                        <span className="text-[12px] text-[#9CA3AF] font-bold mt-0.5 w-[30px]">#22</span>
                        <div className="flex-1 flex flex-col gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="error" className="!bg-[#FEE2E2] !text-[#991B1B]">Dir. Penal</Badge>
                                <Badge variant="error">Difícil</Badge>
                            </div>
                            <p className="text-[14px] text-[#374151] line-clamp-2 leading-[1.6]">
                                O peculato-desvio:
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                                <div className="bg-[#FEE2E2] text-[#B91C1C] px-2 py-0.5 rounded-[4px] text-[11px] font-bold flex items-center gap-1 shadow-sm border border-[#FCA5A5]">
                                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                    Errado
                                </div>
                                <span className="text-[12px] text-[#9CA3AF] hover:text-[#7C3AED] transition-colors cursor-pointer ml-4">Revisar questão</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

const TableRow = ({ discipline, questions, correct, rate, vs, trend, color }) => {
    return (
        <tr className="hover:bg-[#F9FAFB] transition-colors">
            <td className="px-6 py-4 font-medium text-[#111827]">{discipline}</td>
            <td className="px-6 py-4 text-[#6B7280]">{questions}</td>
            <td className="px-6 py-4 text-[#6B7280]">{correct}</td>
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-[100px] h-[6px] bg-[#F3F4F6] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-500 ease-out ${color}`} style={{ width: `${rate}%` }} />
                    </div>
                    <span className="text-[#374151] font-medium text-[13px] w-[32px]">{rate}%</span>
                </div>
            </td>
            <td className="px-6 py-4 text-[#6B7280] text-[13px] font-medium">
                <div className={`flex items-center gap-1 ${trend === 'up' ? 'text-[#15803D]' : 'text-[#B91C1C]'}`}>
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d={trend === 'up' ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6'} /></svg>
                    {vs}
                </div>
            </td>
        </tr>
    )
}
