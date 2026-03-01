import React from 'react';
import { Button } from './Button';

export const PecaEditor = () => {
    return (
        <div className="flex flex-col lg:flex-row gap-5 w-full font-sans">

            {/* Editor Panel */}
            <div className="w-full lg:w-[60%] flex flex-col bg-white rounded-[12px] border border-[#E5E7EB] shadow-[0_2px_8px_rgba(0,0,0,0.06)] min-h-[400px]">

                {/* Toolbar */}
                <div className="h-[48px] bg-[#F9FAFB] border-b border-[#F3F4F6] rounded-t-[12px] flex items-center px-4 gap-2">
                    <button className="flex items-center gap-1 text-[#374151] hover:bg-[#E5E7EB] px-2 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors border-none bg-transparent cursor-pointer">
                        Estrutura da Peça
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
                    </button>

                    <div className="w-[1px] h-[24px] bg-[#E5E7EB] mx-1" />

                    <button className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] rounded-[6px] transition-colors border-none bg-transparent cursor-pointer">
                        <span className="font-serif font-bold text-[16px]">B</span>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] rounded-[6px] transition-colors border-none bg-transparent cursor-pointer">
                        <span className="font-serif italic text-[16px]">I</span>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] rounded-[6px] transition-colors border-none bg-transparent cursor-pointer">
                        <span className="font-serif underline text-[16px]">U</span>
                    </button>

                    <div className="w-[1px] h-[24px] bg-[#E5E7EB] mx-1" />

                    <button className="flex items-center gap-1.5 text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] px-2 py-1.5 rounded-[6px] text-[13px] font-medium transition-colors border-none bg-transparent cursor-pointer">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" /></svg>
                        Citação Legal
                    </button>
                </div>

                {/* Text Area */}
                <div className="flex-1 p-[24px]">
                    <div
                        className="w-full h-full font-serif text-[15px] leading-[2] text-[#111827] outline-none whitespace-pre-wrap select-text caret-[#7C3AED]"
                        contentEditable
                        suppressContentEditableWarning
                    >
                        EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ... VARA CÍVEL DA COMARCA DE ...

                        JOÃO DA SILVA, brasileiro, solteiro, portador do CPF n.º ..., residente e domiciliado na Rua ..., n.º ..., vem respeitosamente à presença de Vossa Excelência, por meio de seu advogado que esta subscreve (OAB/... n.º ...), com fundamento nos artigos 319 e seguintes do CPC e no artigo 186 do Código Civil, propor a presente

                        AÇÃO DE INDENIZAÇÃO POR DANOS MORAIS...
                    </div>
                </div>

                {/* Footer */}
                <div className="h-[60px] border-t border-[#F3F4F6] flex items-center justify-between px-[24px] bg-white rounded-b-[12px]">
                    <span className="text-[12px] text-[#6B7280]">347 palavras</span>
                    <Button variant="primary">Enviar para Correção</Button>
                </div>

            </div>

            {/* Feedback Panel */}
            <div className="w-full lg:w-[40%] bg-[#F9FAFB] rounded-[12px] border border-[#E5E7EB] p-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex flex-col gap-[20px]">

                {/* Header */}
                <div className="flex items-end gap-4 border-b border-[#E5E7EB] pb-4">
                    <div className="flex-1">
                        <h3 className="text-[1.125rem] font-semibold text-[#111827] mb-1">Análise da Peça</h3>
                        <p className="text-[13px] text-[#6B7280]">Avaliada pelos critérios da banca FGV</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="flex items-baseline gap-1">
                            <span className="text-[2.5rem] font-bold text-[#7C3AED] leading-none">7.2</span>
                        </div>
                        <span className="text-[12px] text-[#9CA3AF] uppercase tracking-wide font-semibold mt-1">de 10 pts</span>
                    </div>
                </div>

                {/* Criteria bars */}
                <div className="flex flex-col gap-3">
                    <Criterion label="Estrutura e Formato" score={4.5} max={5} percent={90} color="green" />
                    <Criterion label="Fundamentação Legal" score={3.5} max={5} percent={70} color="amber" />
                    <Criterion label="Coerência dos Pedidos" score={4.0} max={5} percent={80} color="green" />
                    <Criterion label="Linguagem Técnica" score={3.25} max={5} percent={65} color="amber" />
                </div>

                {/* Comments */}
                <div className="flex flex-col gap-3 mt-2">
                    <div className="bg-[#F0FDF4] border border-[#86EFAC] rounded-[8px] p-3 flex gap-2">
                        <svg className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        <span className="text-[13px] text-[#166534] leading-[1.6]">Peça identificou corretamente o foro competente.</span>
                    </div>

                    <div className="bg-[#FEE2E2] border border-[#FCA5A5] rounded-[8px] p-3 flex gap-2">
                        <svg className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        <span className="text-[13px] text-[#991B1B] leading-[1.6]">Pedido de tutela antecipada sem fundamentação do periculum in mora.</span>
                    </div>

                    <div className="bg-[#FFFEF0] border border-[#FCD34D] rounded-[8px] p-3 flex gap-2 shadow-sm">
                        <span className="text-[16px] shrink-0">💡</span>
                        <span className="text-[13px] text-[#92400E] leading-[1.6]">Inclua o fundamento do <strong className="font-semibold">Art. 273 CPC</strong> para fortalecer o pedido liminar.</span>
                    </div>
                </div>

            </div>

        </div>
    );
};

const Criterion = ({ label, score, max, percent, color }) => {
    const bgColors = {
        green: 'bg-[#22C55E]',
        amber: 'bg-[#F59E0B]',
        red: 'bg-[#EF4444]'
    };

    return (
        <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-[14px]">
                <span className="font-semibold text-[#374151]">{label}</span>
                <span className="font-medium text-[#6B7280] text-[13px]">{score}/{max}</span>
            </div>
            <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full ${bgColors[color] || bgColors.green}`}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
}
