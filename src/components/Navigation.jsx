import React from 'react';
import { Badge } from './Badge';
import { Avatar } from './Avatar';

// 7a. Topbar
export const Topbar = () => {
    return (
        <div className="w-full h-[64px] bg-white border-b border-[#F3F4F6] shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-center justify-between px-6 z-[200]">
            <div className="flex items-center gap-2">
                <div className="w-[120px] h-[32px] bg-neutral-200 rounded animate-pulse" /> {/* Logo placeholder */}
            </div>

            <div className="flex gap-8 h-full">
                <div className="h-full flex items-center border-b-[3px] border-[#7C3AED] text-[#7C3AED] font-medium text-[0.875rem] font-sans">
                    Dashboard
                </div>
                <div className="h-full flex items-center text-[#6B7280] hover:text-[#111827] font-medium text-[0.875rem] font-sans cursor-pointer transition-colors">
                    Questões
                </div>
                <div className="h-full flex items-center text-[#6B7280] hover:text-[#111827] font-medium text-[0.875rem] font-sans cursor-pointer transition-colors">
                    Simulados
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Badge variant="streak">🔥 7 dias</Badge>
                <div className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-500 cursor-pointer hover:bg-neutral-50 hover:text-neutral-900 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
                </div>
                <Avatar initials="JS" size="sm" />
            </div>
        </div>
    );
};

// 7b. Sidebar Navigation
export const Sidebar = ({ expanded = true }) => {
    const widthClass = expanded ? 'w-[240px]' : 'w-[64px]';

    return (
        <div className={`h-full bg-white border-r border-[#F3F4F6] flex flex-col z-10 transition-all duration-300 ${widthClass}`}>
            <div className="h-[64px] flex items-center px-4 border-b border-transparent">
                {expanded ? (
                    <div className="w-[120px] h-[24px] bg-neutral-200 rounded animate-pulse mx-0" />
                ) : (
                    <div className="w-[32px] h-[32px] bg-neutral-200 rounded-full animate-pulse mx-auto" />
                )}
            </div>

            <div className="flex-1 py-4 overflow-y-auto">
                <div className="px-3 mb-2">
                    {expanded && <div className="text-[0.6875rem] font-semibold text-[#9CA3AF] px-3 mb-2 uppercase tracking-wider font-sans">Estudo</div>}

                    <div className="h-[44px] bg-[#F5F0FF] text-[#7C3AED] rounded-[10px] flex items-center px-3 cursor-pointer relative mb-1">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#BFDF2A] rounded-r-full" />
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>
                        {expanded && <span className="ml-3 font-medium text-[0.875rem] font-sans">Dashboard</span>}
                    </div>

                    <div className="h-[44px] text-[#6B7280] hover:bg-[#F9FAFB] rounded-[10px] flex items-center px-3 cursor-pointer mb-1 transition-colors">
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" x2="12.01" y1="17" y2="17" /></svg>
                        {expanded && <span className="ml-3 font-medium text-[0.875rem] font-sans">Questões</span>}
                    </div>

                    <div className="h-[44px] text-[#6B7280] hover:bg-[#F9FAFB] rounded-[10px] flex items-center px-3 cursor-pointer mb-1 transition-colors">
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                        {expanded && <span className="ml-3 font-medium text-[0.875rem] font-sans">Simulados</span>}
                    </div>

                    <div className="h-[44px] text-[#6B7280] hover:bg-[#F9FAFB] rounded-[10px] flex items-center px-3 cursor-pointer mb-1 transition-colors">
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="14" x="3" y="5" rx="2" ry="2" /><path d="M3 9h18" /><path d="M9 21v-4" /><path d="M15 21v-4" /></svg>
                        {expanded && <span className="ml-3 font-medium text-[0.875rem] font-sans">Flashcards</span>}
                    </div>

                    <div className="h-[44px] text-[#6B7280] hover:bg-[#F9FAFB] rounded-[10px] flex items-center px-3 cursor-pointer mb-4 transition-colors">
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /><path d="m9 16 2 2 4-4" /></svg>
                        {expanded && <span className="ml-3 font-medium text-[0.875rem] font-sans">Plano de Estudos</span>}
                    </div>
                </div>

                <div className="px-3">
                    {expanded && <div className="text-[0.6875rem] font-semibold text-[#9CA3AF] px-3 mb-2 uppercase tracking-wider font-sans">Prova</div>}

                    <div className="h-[44px] text-[#6B7280] hover:bg-[#F9FAFB] rounded-[10px] flex items-center px-3 cursor-pointer mb-1 transition-colors">
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
                        {expanded && <span className="ml-3 font-medium text-[0.875rem] font-sans">Correção de Peças</span>}
                    </div>

                    <div className="h-[44px] text-[#6B7280] hover:bg-[#F9FAFB] rounded-[10px] flex items-center px-3 cursor-pointer mb-1 transition-colors">
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>
                        {expanded && <span className="ml-3 font-medium text-[0.875rem] font-sans">Diagnóstico de Prontidão</span>}
                    </div>
                </div>
            </div>

            <div className={`p-4 border-t border-[#F3F4F6] flex items-center ${expanded ? 'justify-between' : 'justify-center'}`}>
                <div className="flex items-center gap-3">
                    <Avatar initials="JS" size="sm" groupIndex={1} />
                    {expanded && (
                        <div className="flex flex-col">
                            <span className="text-[0.875rem] font-medium text-[#111827] font-sans">João Silva</span>
                            <span className="text-[0.75rem] text-[#6B7280] font-sans">Candidato</span>
                        </div>
                    )}
                </div>
                {expanded && (
                    <div className="text-[#9CA3AF] hover:text-[#374151] cursor-pointer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                    </div>
                )}
            </div>
        </div>
    );
};

// 7c. Tab Navigation
export const Tabs = () => {
    return (
        <div className="flex border-b border-[#E5E7EB] bg-transparent">
            <div className="px-4 py-3 text-[0.875rem] font-medium font-sans text-[#7C3AED] relative cursor-pointer">
                Desempenho
                <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#7C3AED] rounded-t-sm" />
            </div>
            <div className="px-4 py-3 text-[0.875rem] font-medium font-sans text-[#6B7280] hover:text-[#374151] cursor-pointer transition-colors">
                Questões
            </div>
            <div className="px-4 py-3 text-[0.875rem] font-medium font-sans text-[#6B7280] hover:text-[#374151] cursor-pointer transition-colors">
                Flashcards
            </div>
            <div className="px-4 py-3 text-[0.875rem] font-medium font-sans text-[#6B7280] hover:text-[#374151] cursor-pointer transition-colors">
                Simulados
            </div>
            <div className="px-4 py-3 text-[0.875rem] font-medium font-sans text-[#6B7280] hover:text-[#374151] cursor-pointer transition-colors">
                Peças
            </div>
        </div>
    );
};

// 7d. Bottom Navigation
export const BottomNav = () => {
    return (
        <div className="w-full h-[56px] bg-white border-t border-[#F3F4F6] flex justify-between items-center px-4 z-[200]">
            <div className="flex flex-col items-center justify-center w-[20%] text-[#9CA3AF] cursor-pointer hover:text-[#6B7280]">
                <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                <span className="text-[0.625rem] font-medium font-sans">Casa</span>
            </div>

            <div className="flex flex-col items-center justify-center w-[20%] text-[#7C3AED] relative cursor-pointer">
                <div className="w-1.5 h-1.5 bg-[#BFDF2A] rounded-full absolute -top-1" />
                <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" x2="12.01" y1="17" y2="17" /></svg>
                <span className="text-[0.625rem] font-medium font-sans">Questões</span>
            </div>

            <div className="flex flex-col items-center justify-center w-[20%] text-[#9CA3AF] cursor-pointer hover:text-[#6B7280]">
                <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                <span className="text-[0.625rem] font-medium font-sans">Simulado</span>
            </div>

            <div className="flex flex-col items-center justify-center w-[20%] text-[#9CA3AF] cursor-pointer hover:text-[#6B7280]">
                <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="14" x="3" y="5" rx="2" ry="2" /><path d="M3 9h18" /><path d="M9 21v-4" /><path d="M15 21v-4" /></svg>
                <span className="text-[0.625rem] font-medium font-sans">Flashcards</span>
            </div>

            <div className="flex flex-col items-center justify-center w-[20%] text-[#9CA3AF] cursor-pointer hover:text-[#6B7280]">
                <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                <span className="text-[0.625rem] font-medium font-sans">Perfil</span>
            </div>
        </div>
    );
};
