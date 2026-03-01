import React, { useState } from 'react';
import { Badge } from './Badge';

export const Flashcard = () => {
    const [revealed, setRevealed] = useState(false);

    return (
        <div className="perspective-1000 w-[340px] h-fit">
            <div
                className={`w-full relative preserve-3d transition-transform duration-600 ease-in-out cursor-pointer ${revealed ? 'rotate-y-180' : ''}`}
                style={{
                    transformStyle: 'preserve-3d',
                    transition: 'transform 600ms cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
            >
                {/* Front Face */}
                <div
                    onClick={() => !revealed && setRevealed(true)}
                    className={`w-full bg-white rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.1)] p-6 flex flex-col items-center justify-between text-center min-h-[300px] border border-[#E5E7EB] ${revealed ? 'backface-hidden shadow-none pointer-events-none' : ''}`}
                    style={{ backfaceVisibility: 'hidden', position: revealed ? 'absolute' : 'relative', top: 0, left: 0 }}
                >
                    <div className="flex gap-2">
                        <Badge variant="info">Direito Penal</Badge>
                        <Badge variant="phase1">Revisão em 3 dias</Badge>
                    </div>

                    <p className="text-[18px] font-serif leading-[1.6] text-[#111827] mt-8 mb-8">
                        O que é o princípio da insignificância (ou bagatela) no Direito Penal?
                    </p>

                    <div className="flex flex-col items-center opacity-70">
                        <span className="text-[12px] text-[#9CA3AF] mb-2 font-sans uppercase tracking-widest font-semibold">Toque para revelar</span>
                        <div className="flex gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB]" />
                        </div>
                    </div>
                </div>

                {/* Back Face */}
                <div
                    className={`w-full bg-[#F5F0FF] rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6 flex flex-col items-center min-h-[300px] border border-[#EDE0FF] ${!revealed ? 'backface-hidden invisible' : 'rotate-y-180'}`}
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                    <span className="text-[12px] text-[#4C1D95] font-sans font-bold uppercase tracking-widest mb-4">Resposta</span>

                    <p className="text-[15px] font-serif leading-[1.7] text-[#1F2937] text-center flex-1 w-full">
                        Princípio que exclui a tipicidade material de condutas que, embora formalmente típicas, causam ínfima lesão ao bem jurídico tutelado. Requisitos STF: mínima ofensividade, ausência de periculosidade social da ação, reduzido grau de reprovabilidade, inexpressividade da lesão.
                    </p>

                    <div className="flex gap-2 w-full mt-6">
                        <button onClick={(e) => { e.stopPropagation(); setRevealed(false) }} className="flex-1 bg-[#FEE2E2] hover:bg-[#FECACA] text-[#B91C1C] py-2 px-1 rounded-lg text-[13px] font-semibold font-sans transition-colors cursor-pointer border-none leading-tight h-[44px]">Não<br />Sabia</button>
                        <button onClick={(e) => { e.stopPropagation(); setRevealed(false) }} className="flex-1 bg-[#FEF3C7] hover:bg-[#FEF08A] text-[#B45309] py-2 px-1 rounded-lg text-[13px] font-semibold font-sans transition-colors cursor-pointer border-none leading-tight h-[44px]">Sabia<br />Parcialmente</button>
                        <button onClick={(e) => { e.stopPropagation(); setRevealed(false) }} className="flex-1 bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#15803D] py-2 px-1 rounded-lg text-[13px] font-semibold font-sans transition-colors cursor-pointer border-none leading-tight h-[44px]">Sabia<br />Bem</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
