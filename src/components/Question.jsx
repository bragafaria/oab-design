import React from 'react';
import { Button } from './Button';
import { Badge } from './Badge';

export const QuestionCard = ({ status = 'default' }) => {
    return (
        <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-6 font-sans">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Badge variant="info">Direito Civil</Badge>
                    <Badge variant="warning">Médio</Badge>
                    <Badge variant="default">FGV 45º Exame</Badge>
                </div>
                <div className="text-neutral-400 hover:text-[#7C3AED] cursor-pointer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" /></svg>
                </div>
            </div>

            <p className="text-[12px] text-[#9CA3AF] mb-3">Questão 23 de 80</p>

            <p className="text-[16px] font-serif leading-[1.7] text-[#1F2937] mb-6">
                Assinale a alternativa que apresenta, corretamente, os requisitos para a constituição de servidão, de acordo com o Código Civil:
            </p>

            <div className="space-y-3 mb-6">
                <OptionButton letter="A" status={status === 'answered' ? 'correct' : 'default'} text="utilidade para o prédio dominante, e gravar o prédio serviente..." />
                <OptionButton letter="B" status={status === 'answered' ? 'dimmed' : 'default'} text="acordo verbal entre os proprietários limítrofes..." />
                <OptionButton letter="C" status={status === 'answered' ? 'incorrect' : 'default'} text="registro no Cartório de Imóveis, sendo dispensável a utilidade..." />
                <OptionButton letter="D" status={status === 'answered' ? 'dimmed' : 'default'} text="uso contínuo por mais de 5 anos, independente de registro..." />
            </div>

            {status === 'answered' ? (
                <div className="bg-[#FFFEF0] border-l-4 border-[#BFDF2A] p-4 rounded-r-[8px] flex items-start justify-between">
                    <span className="text-[14px] font-serif leading-[1.7] text-[#1F2937]">
                        <strong>Art. 1.378 CC</strong> — A servidão proporciona utilidade para o prédio dominante, e grava o prédio serviente...
                    </span>
                    <Button variant="ghost" size="sm" className="shrink-0 ml-4">Ver no Tutor</Button>
                </div>
            ) : (
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-[#F3F4F6]">
                    <Button variant="ghost">Tutor IA</Button>
                    <Button variant="primary">Responder</Button>
                </div>
            )}
        </div>
    );
};

const OptionButton = ({ letter, text, status = 'default' }) => {
    const states = {
        default: 'bg-white border-[#E5E7EB] text-[#374151]',
        correct: 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]',
        incorrect: 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]',
        dimmed: 'bg-white border-[#E5E7EB] text-[#374151] opacity-50',
    };

    return (
        <button className={`w-full flex items-start gap-4 p-4 rounded-[10px] border transition-all duration-200 text-left font-serif text-[14px] leading-relaxed cursor-pointer hover:border-[#D1D5DB] ${states[status]}`}>
            <div className="flex items-center justify-center w-6 shrink-0 font-sans font-bold text-[#7C3AED]">
                {status === 'correct' ? (
                    <svg className="w-5 h-5 text-[#22C55E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                ) : status === 'incorrect' ? (
                    <svg className="w-5 h-5 text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                ) : (
                    letter
                )}
            </div>
            <span>{text}</span>
        </button>
    );
};
