import React from 'react';

export const Gamification = () => {
    return (
        <div className="flex flex-col gap-8 font-sans w-full">

            <div className="flex gap-8">
                {/* 15a. Streak Display */}
                <div className="w-[300px] shrink-0 bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-5">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#EA580C] to-[#FDBA74] flex items-center justify-center text-[24px] shadow-sm">
                            🔥
                        </div>
                        <div>
                            <div className="text-[48px] font-extrabold text-[#F97316] leading-none mb-1">12</div>
                            <span className="text-[13px] text-[#6B7280]">dias consecutivos</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1.5 mb-2">
                        {/* Mini Calendar Grid (Last 14 days) */}
                        {[...Array(14)].map((_, i) => {
                            const isToday = i === 13;
                            const studied = i >= 4; // studied last 10 days

                            let classes = "w-6 h-6 rounded-[4px] ";
                            if (isToday) {
                                classes += "bg-[#BFDF2A] ring-2 ring-offset-2 ring-[#7C3AED]";
                            } else if (studied) {
                                classes += "bg-[#BFDF2A]";
                            } else {
                                classes += "bg-[#F3F4F6]";
                            }
                            return <div key={i} className={classes} />;
                        })}
                    </div>
                    <div className="text-[12px] text-[#9CA3AF] text-right mt-2">Recorde: 23 dias</div>
                </div>

                {/* 15b. Achievement Badges Grid */}
                <div className="flex-1 bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6">
                    <div className="grid grid-cols-3 gap-6 h-full items-center">
                        <Badge unlocked icon="⭐" name="Primeiros Passos" delay="0ms" />
                        <Badge unlocked icon="🎯" name="100 Questões" delay="150ms" />
                        <Badge unlocked icon="🔥" name="Sequência 7 dias" delay="300ms" />
                        <Badge locked icon="📚" name="Mestre Civil" />
                        <Badge locked icon="🏆" name="Simulado Completo" />
                        <Badge locked icon="👑" name="Aprovado!" />
                    </div>
                </div>
            </div>

            {/* 15c. XP Level Bar */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6 flex flex-col gap-3">
                <div className="flex items-end justify-between">
                    <div className="px-3 py-1 bg-[#F5F0FF] text-[#7C3AED] rounded-[8px] text-[13px] font-bold uppercase tracking-widest border border-[#EDE0FF]">
                        Nível 8 — Avançado
                    </div>
                    <span className="font-bold text-[#111827] text-[15px]">670 <span className="text-[13px] text-[#6B7280] font-medium">/ 1000 XP</span></span>
                </div>

                <div className="flex-1 h-[12px] bg-[#E5E7EB] rounded-full overflow-hidden w-full relative">
                    <div className="h-full bg-[#BFDF2A] rounded-full w-[67%] transition-all duration-1000 ease-out" />
                </div>

                <span className="text-[13px] text-[#6B7280] text-center mt-1">
                    Próximo nível: <strong className="text-[#374151]">Especialista</strong> — faltam 330 XP
                </span>
            </div>

        </div>
    );
};

const Badge = ({ unlocked, icon, name, delay }) => {
    return (
        <div className={`flex flex-col items-center gap-2 group ${unlocked ? 'opacity-100' : 'opacity-60 grayscale'}`}>
            <div className={`w-[56px] h-[56px] rounded-full flex items-center justify-center text-[24px] relative transition-all duration-300
                ${unlocked
                    ? 'bg-[#FFF7ED] text-[#F97316] shadow-[0_0_12px_rgba(249,115,22,0.3)] ring-2 ring-[#FDBA74] group-hover:scale-110'
                    : 'bg-[#F3F4F6] text-[#9CA3AF]'}`
            }>
                {icon}
                {unlocked && <div className="absolute inset-0 rounded-full animate-ping opacity-20 border-[2px] border-[#F97316]" style={{ animationDelay: delay }} />}
            </div>
            <span className={`text-[11px] font-bold text-center leading-tight ${unlocked ? 'text-[#374151]' : 'text-[#9CA3AF]'}`}>
                {name}
            </span>
        </div>
    );
}
