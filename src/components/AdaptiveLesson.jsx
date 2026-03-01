import React from 'react';
import { Button } from './Button';
import { Badge } from './Badge';

export const AdaptiveLesson = () => {
    return (
        <div className="w-full bg-white rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-[#E5E7EB] font-sans overflow-hidden">

            {/* Header */}
            <div className="bg-[#FAFAFA] p-6 border-b border-[#F3F4F6]">
                <div className="flex items-center gap-3 mb-3">
                    <Badge variant="brand" className="pl-1"><span className="mr-1">📚</span> Aula Rápida — antes de treinar</Badge>
                </div>
                <h2 className="text-[20px] lg:text-[24px] font-bold text-[#111827] mb-2 leading-tight">Direito Empresarial — Títulos de Crédito</h2>
                <p className="text-[14px] text-[#6B7280] mb-4">Você nunca treinou este subtópico. Leia antes de começar as questões.</p>
                <div className="flex items-center gap-1.5 text-[13px] text-[#7C3AED] font-bold uppercase tracking-widest bg-[#F5F0FF] w-fit px-2.5 py-1 rounded-[6px] border border-[#EDE0FF]">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                    Leitura estimada: 7 minutos
                </div>
            </div>

            {/* Content Sections */}
            <div className="p-6 lg:p-8 flex flex-col gap-8">

                {/* 1. Conceito Central */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-6 h-6 rounded-full bg-[#111827] text-white flex items-center justify-center text-[12px] font-bold">1</div>
                        <h3 className="text-[16px] font-bold text-[#111827]">Conceito Central</h3>
                    </div>
                    <p className="text-[15px] font-serif leading-[1.7] text-[#374151] pl-9">
                        Documento necessário para o exercício do direito literal e autônomo nele mencionado. Só produz efeito quando preenche os requisitos da lei (Art. 887, CC).
                    </p>
                </section>

                {/* Divider */}
                <div className="w-full h-[1px] bg-[#F3F4F6] ml-9" style={{ width: 'calc(100% - 36px)' }} />

                {/* 2. O que a FGV cobra */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-6 h-6 rounded-full bg-[#111827] text-white flex items-center justify-center text-[12px] font-bold">2</div>
                        <h3 className="text-[16px] font-bold text-[#111827]">O que a FGV cobra</h3>
                    </div>
                    <div className="pl-9">
                        <div className="bg-[#FFFBF0] border border-[#FDE68A] rounded-[8px] p-4 text-[14px] text-[#92400E] font-medium leading-[1.6]">
                            <ul className="list-disc pl-5 space-y-1.5 marker:text-[#F59E0B]">
                                <li><strong>Cartularidade:</strong> posse do documento é indispensável.</li>
                                <li><strong>Literalidade:</strong> vale apenas o que está escrito no título.</li>
                                <li><strong>Autonomia:</strong> os direitos são independentes (desvincula da obrigação original).</li>
                                <li><strong>Endosso vs Cessão Civil:</strong> FGV adora testar a diferença de responsabilidade.</li>
                                <li><strong>Prazos Prescricionais:</strong> atenção especial ao cheque (6 meses) e nota promissória (3 anos).</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Divider */}
                <div className="w-full h-[1px] bg-[#F3F4F6] ml-9" style={{ width: 'calc(100% - 36px)' }} />

                {/* 3. Legislação Essencial */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-6 h-6 rounded-full bg-[#111827] text-white flex items-center justify-center text-[12px] font-bold">3</div>
                        <h3 className="text-[16px] font-bold text-[#111827]">Legislação Essencial</h3>
                    </div>
                    <div className="pl-9">
                        <div className="bg-[#F7FCDE] border border-[#DFF27E] rounded-[8px] p-4 flex flex-wrap gap-2 items-center">
                            <div className="bg-white text-[#3F520A] px-2.5 py-1 rounded-[6px] text-[12px] font-bold border border-[#C8E640] shadow-sm uppercase tracking-widest flex gap-1 items-center">Art. 887 CC</div>
                            <div className="bg-white text-[#3F520A] px-2.5 py-1 rounded-[6px] text-[12px] font-bold border border-[#C8E640] shadow-sm uppercase tracking-widest">Lei do Cheque (7.357/85)</div>
                            <div className="bg-white text-[#3F520A] px-2.5 py-1 rounded-[6px] text-[12px] font-bold border border-[#C8E640] shadow-sm uppercase tracking-widest">Dec. 57.663/66 (LUG)</div>
                        </div>
                    </div>
                </section>

                {/* Divider */}
                <div className="w-full h-[1px] bg-[#F3F4F6] ml-9" style={{ width: 'calc(100% - 36px)' }} />

                {/* 4. Distinções Importantes */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-6 h-6 rounded-full bg-[#111827] text-white flex items-center justify-center text-[12px] font-bold">4</div>
                        <h3 className="text-[16px] font-bold text-[#111827]">Distinções Importantes</h3>
                    </div>
                    <div className="pl-9 pr-2">
                        <div className="grid grid-cols-2 rounded-[8px] border border-[#E5E7EB] overflow-hidden">
                            <div className="bg-[#F9FAFB] p-3 text-[12px] font-bold text-[#374151] border-b border-r border-[#E5E7EB] uppercase tracking-wider">Endosso</div>
                            <div className="bg-[#F9FAFB] p-3 text-[12px] font-bold text-[#374151] border-b border-[#E5E7EB] uppercase tracking-wider">Cessão Civil de Crédito</div>

                            <div className="p-3 text-[14px] font-serif text-[#1F2937] border-r border-b border-[#E5E7EB]">Endossante responde pelo adimplemento (salvo cláusula).</div>
                            <div className="p-3 text-[14px] font-serif text-[#1F2937] border-b border-[#E5E7EB]">Cedente responde apenas pela existência do crédito.</div>

                            <div className="p-3 text-[14px] font-serif text-[#1F2937] border-r border-[#E5E7EB] bg-[#F9FAFB]">Inoponibilidade das exceções pessoais ao terceiro de boa-fé.</div>
                            <div className="p-3 text-[14px] font-serif text-[#1F2937] bg-[#F9FAFB]">Devedor pode opor contra cessionário as defesas que tinha contra cedente.</div>
                        </div>
                    </div>
                </section>

                {/* Divider */}
                <div className="w-full h-[1px] bg-[#F3F4F6] ml-9" style={{ width: 'calc(100% - 36px)' }} />

                {/* 5. Resumo em 5 linhas */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-6 h-6 rounded-full bg-[#111827] text-white flex items-center justify-center text-[12px] font-bold">5</div>
                        <h3 className="text-[16px] font-bold text-[#111827]">Resumo Direto</h3>
                    </div>
                    <p className="text-[15px] font-serif leading-[1.8] text-[#1F2937] pl-9 italic bg-[#F9FAFB] p-4 rounded-r-[8px] border-l-[4px] border-[#D1D5DB] ml-9">
                        Títulos de crédito materializam direitos autônomos e circulam primariamente por endosso, conferindo enorme segurança jurídica ao portador de boa-fé. A posse do documento (cartularidade) é regra, e quem assina vincula-se à obrigação exata escrita (literalidade), não podendo o devedor alegar problemas do negócio com o credor original para não pagar a quem recebeu o título legitimamente.
                    </p>
                </section>

            </div>

            {/* Footer Actions */}
            <div className="bg-[#FAFAFA] border-t border-[#F3F4F6] p-6 lg:p-8 flex flex-col items-center justify-center gap-4">
                <span className="text-[14px] font-bold text-[#374151] uppercase tracking-widest">Lição concluída? Comece as questões:</span>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-2">
                    <Button variant="ghost" className="order-2 sm:order-1 sm:w-[150px] justify-center">Pular Aula</Button>
                    <Button variant="primary" className="order-1 sm:order-2 sm:w-[320px] justify-center">Iniciar Questões de Títulos de Crédito</Button>
                </div>
            </div>

        </div>
    );
};
