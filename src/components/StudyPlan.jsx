import React from 'react';
import { Button } from './Button';
import { ProgressBar } from './ProgressBar';

export const StudyPlan = () => {
    return (
        <div className="w-full flex flex-col gap-8 font-sans">

            {/* 14a. Weekly Study Plan */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6 overflow-x-auto">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-[18px] font-bold text-[#111827]">Plano Semanal — 24 a 30 Fev</h3>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                            <svg className="w-4 h-4 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
                            Anterior
                        </Button>
                        <Button variant="ghost" size="sm">
                            Próxima
                            <svg className="w-4 h-4 ml-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-3 min-w-[900px]">
                    <DayCard day="Seg" date="24" isPast />
                    <DayCard day="Ter" date="25" isPast />
                    <DayCard day="Qua" date="26" isToday tasks={[
                        { name: "Flashcards Penal", duration: "20m", color: "#EF4444" },
                        { name: "Questões Civil", duration: "45m", color: "#3B82F6" },
                        { name: "Simulado M13", duration: "2h", color: "#7C3AED" }
                    ]} />
                    <DayCard day="Qui" date="27" tasks={[
                        { name: "Revisão Ética", duration: "30m", color: "#22C55E" },
                        { name: "Questões", duration: "1h", color: "#F59E0B" }
                    ]} />
                    <DayCard day="Sex" date="28" tasks={[
                        { name: "Simulado Geral", duration: "3.5h", color: "#111827" }
                    ]} />
                    <DayCard day="Sáb" date="1" isWeekend />
                    <DayCard day="Dom" date="2" isWeekend />
                </div>
            </div>

            {/* 14b. Study Task Item */}
            <div className="w-full max-w-[600px] bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#E5E7EB] p-6">
                <h3 className="text-[18px] font-bold text-[#111827] mb-6">Tarefas de Hoje</h3>
                <div className="flex flex-col">
                    <TaskItem
                        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="14" x="3" y="5" rx="2" ry="2" /><path d="M3 9h18" /><path d="M9 21v-4" /><path d="M15 21v-4" /></svg>}
                        name="Flashcards Direto Penal"
                        discipline="Dir. Penal"
                        color="bg-[#EF4444]"
                        duration="20 min"
                        status="completed"
                    />
                    <TaskItem
                        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" x2="12.01" y1="17" y2="17" /></svg>}
                        name="Bloco 30 Questões CC"
                        discipline="Dir. Civil"
                        color="bg-[#3B82F6]"
                        duration="45 min"
                        status="in-progress"
                    />
                    <TaskItem
                        icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>}
                        name="Simulado Diagnóstico M13"
                        discipline="Geral"
                        color="bg-[#7C3AED]"
                        duration="2 horas"
                        status="default"
                    />
                </div>
            </div>

        </div>
    );
};

const DayCard = ({ day, date, isToday, isPast, isWeekend, tasks = [] }) => {
    return (
        <div className={`h-[280px] rounded-[12px] border ${isToday ? 'border-[#BFDF2A] bg-[#FAFAF9]' : 'border-[#E5E7EB] bg-white'} relative overflow-hidden flex flex-col`}>
            {isToday && <div className="absolute top-0 left-0 w-full h-[4px] bg-[#BFDF2A]" />}

            <div className={`p-4 border-b ${isToday ? 'border-[#E5E7EB]' : 'border-[#F3F4F6]'} flex items-baseline justify-between`}>
                <span className={`text-[13px] font-bold uppercase tracking-widest ${isToday ? 'text-[#BFDF2A]' : 'text-[#6B7280]'}`}>{day}</span>
                <span className={`text-[20px] font-bold leading-none ${isToday ? 'text-[#111827]' : isPast ? 'text-[#9CA3AF]' : 'text-[#374151]'}`}>{date}</span>
            </div>

            <div className="p-3 flex-1 flex flex-col gap-2 overflow-y-auto">
                {isWeekend ? (
                    <div className="flex-1 flex items-center justify-center text-[13px] text-[#9CA3AF] italic">Revisão livre</div>
                ) : isPast ? (
                    <div className="flex items-center gap-2 p-2 bg-[#F9FAFB] rounded-[8px] opacity-70 border border-[#E5E7EB]">
                        <svg className="w-4 h-4 text-[#22C55E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                        <span className="text-[12px] font-medium text-[#6B7280] line-through">Concluído</span>
                    </div>
                ) : tasks.map((t, i) => (
                    <div key={i} className="flex flex-col bg-white border border-[#E5E7EB] rounded-[8px] p-2.5 relative shadow-sm">
                        <div className="absolute top-0 left-0 w-[4px] h-full rounded-l-[8px]" style={{ backgroundColor: t.color }} />
                        <span className="text-[13px] font-semibold text-[#374151] leading-snug mb-1.5 pl-2 truncate">{t.name}</span>
                        <div className="flex justify-between items-center pl-2">
                            <div className="w-fit bg-[#F3F4F6] px-1.5 py-0.5 rounded-[4px] text-[10px] font-bold text-[#6B7280]">{t.duration}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const TaskItem = ({ icon, name, discipline, color, duration, status = 'default' }) => {

    let containerClass = "w-full flex items-center gap-4 p-4 border border-x-transparent border-t-transparent border-b-[#E5E7EB] transition-colors bg-white relative";
    let textClass = "text-[14px] font-bold text-[#111827]";
    let iconClass = "w-5 h-5 text-[#6B7280]";

    if (status === 'completed') {
        containerClass += " opacity-60";
        textClass += " line-through text-[#6B7280]";
    } else if (status === 'in-progress') {
        containerClass += " bg-[#F9FAFB]";
    } else {
        containerClass += " hover:bg-[#F9FAFB] cursor-pointer";
    }

    return (
        <div className={containerClass}>
            {status === 'in-progress' && (
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#BFDF2A] rounded-r-full shadow-[0_0_8px_rgba(191,223,42,0.8)] animate-pulse" />
            )}

            <div className={`w-10 h-10 rounded-[10px] border border-[#E5E7EB] bg-white flex items-center justify-center shrink-0 relative ${status === 'completed' ? 'opacity-50' : ''}`}>
                {icon}
                <div className={`absolute -right-1 -top-1 w-3 h-3 rounded-full border-2 border-white ${color}`} />
            </div>

            <div className="flex-1 flex flex-col justify-center">
                <span className={textClass}>{name}</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 mr-4">
                <div className="bg-[#F3F4F6] text-[#4B5563] px-2 py-1 rounded-[6px] text-[11px] font-bold uppercase tracking-widest">{discipline}</div>
                <div className="text-[#9CA3AF] text-[12px] font-semibold ml-2 flex gap-1 items-center">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                    {duration}
                </div>
            </div>

            <div className={`w-6 h-6 rounded-[6px] border-[2px] shrink-0 flex items-center justify-center transition-colors cursor-pointer ${status === 'completed'
                    ? 'bg-[#22C55E] border-[#22C55E] text-white'
                    : 'bg-white border-[#D1D5DB] hover:border-[#BFDF2A]'
                }`}>
                {status === 'completed' && <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
            </div>
        </div>
    )
}
