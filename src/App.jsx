import { useState, useEffect } from 'react'

// Layout
import { Topbar, Sidebar, BottomNav, Tabs } from './components/Navigation'

// Components
import { Button } from './components/Button'
import { Badge } from './components/Badge'
import { Card } from './components/Card'
import { Input } from './components/Input'
import { ProgressBar } from './components/ProgressBar'
import { ScoreRing } from './components/ScoreRing'
import { Heatmap } from './components/Heatmap'
import { Avatar } from './components/Avatar'
import { Toggle } from './components/Toggle'
import { Toast, Alert } from './components/Alerts'

// New complex components
import { QuestionCard } from './components/Question'
import { Flashcard } from './components/Flashcard'
import { Chat } from './components/Chat'
import { PecaEditor } from './components/PecaEditor'
import { ExamMode } from './components/ExamMode'
import { StatsCards } from './components/Stats'
import { DiagnosticBanner } from './components/DiagnosticBanner'
import { StudyPlan } from './components/StudyPlan'
import { Gamification } from './components/Gamification'
import { LegalText } from './components/LegalText'
import { Modals } from './components/Modals'
import { Lists } from './components/Lists'
import { Onboarding } from './components/Onboarding'
import { B2BDashboard } from './components/B2BDashboard'
import { PlanCards } from './components/PlanCards'
import { EmptyStates } from './components/EmptyStates'
import { AdaptiveLesson } from './components/AdaptiveLesson'

function App() {
    return (
        <div className="min-h-screen bg-neutral-50 p-8 flex flex-col items-center">
            <div className="max-w-5xl w-full space-y-12 pb-32">
                <header className="border-b border-neutral-200 pb-8">
                    <h1 className="text-4xl font-sans font-bold text-neutral-900 tracking-tight">PrepOAB Design System</h1>
                    <p className="text-lg text-neutral-600 mt-2 font-sans">
                        A comprehensive preview of the design tokens and components based on the design.json specification.
                    </p>
                </header>

                {/* ... Previous sections 1 to 6 remain ... */}
                {/* Colors */}
                <section className="space-y-6">
                    <SectionTitle num="1" title="Color Palette" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ColorWedge title="Brand (Lime)" colors={[
                            { weight: '500 (Primary)', hex: '#BFDF2A', class: 'bg-[#BFDF2A]', textClass: 'text-neutral-900' },
                            { weight: '600 (Hover)', hex: '#A8C620', class: 'bg-[#A8C620]', textClass: 'text-neutral-900' },
                            { weight: '700 (Active)', hex: '#87A018', class: 'bg-[#87A018]', textClass: 'text-white' },
                            { weight: '100 (Subtle)', hex: '#EFF8BE', class: 'bg-[#EFF8BE]', textClass: 'text-neutral-900' }
                        ]} />
                        <ColorWedge title="Accent (Purple)" colors={[
                            { weight: '600 (Primary)', hex: '#7C3AED', class: 'bg-[#7C3AED]', textClass: 'text-white' },
                            { weight: '700 (Hover)', hex: '#6528D0', class: 'bg-[#6528D0]', textClass: 'text-white' },
                            { weight: '100 (Subtle)', hex: '#EDE0FF', class: 'bg-[#EDE0FF]', textClass: 'text-neutral-900' }
                        ]} />
                        <ColorWedge title="Feedback" colors={[
                            { weight: 'Success', hex: '#22C55E', class: 'bg-[#22C55E]', textClass: 'text-white' },
                            { weight: 'Error', hex: '#EF4444', class: 'bg-[#EF4444]', textClass: 'text-white' },
                            { weight: 'Warning', hex: '#F59E0B', class: 'bg-[#F59E0B]', textClass: 'text-white' },
                            { weight: 'Info', hex: '#3B82F6', class: 'bg-[#3B82F6]', textClass: 'text-white' },
                        ]} />
                    </div>
                </section>

                {/* SECTION 2 — BUTTONS */}
                <section className="space-y-8">
                    <SectionTitle num="2" title="Buttons" subtitle="Primary actions and variants." />
                    <div className="bg-white p-8 rounded-[16px] shadow-sm border border-[#E5E7EB] flex flex-wrap gap-4">
                        <Button variant="primary">Primary</Button>
                        <Button variant="secondary">Secondary</Button>
                        <Button variant="ghost">Ghost</Button>
                        <Button variant="danger">Danger</Button>
                        <Button variant="primary" size="sm">Small</Button>
                        <Button variant="primary" size="lg">Large</Button>
                        <Button variant="primary" disabled>Disabled</Button>
                    </div>
                </section>

                {/* SECTION 3 — BADGES */}
                <section className="space-y-8">
                    <SectionTitle num="3" title="Badges" subtitle="Status indicators and labels." />
                    <div className="bg-white p-8 rounded-[16px] shadow-sm border border-[#E5E7EB] flex flex-wrap gap-3">
                        <Badge variant="default">Default</Badge>
                        <Badge variant="brand">Brand</Badge>
                        <Badge variant="success">Success</Badge>
                        <Badge variant="warning">Warning</Badge>
                        <Badge variant="error">Error</Badge>
                        <Badge variant="info">Info</Badge>
                        <Badge variant="phase1">Phase 1</Badge>
                        <Badge variant="phase2">Phase 2</Badge>
                        <Badge variant="streak">Streak</Badge>
                    </div>
                </section>

                {/* SECTION 4 — CARDS */}
                <section className="space-y-8">
                    <SectionTitle num="4" title="Cards" subtitle="Content containers with optional title and footer." />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card title="Card with Title">
                            <p className="text-neutral-600 text-sm">Card content goes here.</p>
                        </Card>
                        <Card title="Card with Footer" footer={<Button variant="ghost" size="sm">Action</Button>}>
                            <p className="text-neutral-600 text-sm">Card with footer action.</p>
                        </Card>
                        <Card>
                            <p className="text-neutral-600 text-sm">Simple card without title or footer.</p>
                        </Card>
                    </div>
                </section>

                {/* SECTION 5 — INPUTS */}
                <section className="space-y-8">
                    <SectionTitle num="5" title="Inputs" subtitle="Form fields and text inputs." />
                    <div className="bg-white p-8 rounded-[16px] shadow-sm border border-[#E5E7EB] max-w-md space-y-6">
                        <Input label="Default input" placeholder="Enter text..." />
                        <Input label="With helper text" placeholder="Enter text..." helperText="This is helper text." />
                        <Input label="With error" placeholder="Enter text..." error helperText="This field has an error." />
                        <Input placeholder="Placeholder only (no label)" />
                    </div>
                </section>

                {/* SECTION 6 — PROGRESS BAR, SCORE RING & HEATMAP */}
                <section className="space-y-8">
                    <SectionTitle num="6" title="Progress Bar, Score Ring & Heatmap" subtitle="Progress indicators and activity visualization." />
                    <div className="bg-white p-8 rounded-[16px] shadow-sm border border-[#E5E7EB] space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest font-sans">6a. Progress Bars</h3>
                            <div className="space-y-4 max-w-md">
                                <ProgressBar value={75} variant="default" />
                                <ProgressBar value={90} variant="success" />
                                <ProgressBar value={45} variant="warning" />
                                <ProgressBar value={25} variant="error" />
                                <ProgressBar value={60} variant="brand" size="lg" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest font-sans">6b. Score Rings</h3>
                            <div className="flex gap-8 flex-wrap">
                                <ScoreRing score={92} size="sm" label="Excelente" />
                                <ScoreRing score={65} size="md" label="Bom" />
                                <ScoreRing score={45} size="lg" label="Atenção" />
                                <ScoreRing score={78} size="xl" label="Acima da média" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest font-sans">6c. Activity Heatmap</h3>
                            <Heatmap />
                        </div>
                    </div>
                </section>

                {/* SECTION 7 — NAVIGATION COMPONENTS */}
                <section className="space-y-8">
                    <SectionTitle num="7" title="Navigation Components" subtitle="Different navigation patterns for mobile and desktop." />

                    <div className="space-y-12 bg-white p-8 rounded-[16px] shadow-sm border border-neutral-100 overflow-hidden relative">
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest font-sans">7a. Topbar</h3>
                            <Topbar />
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest font-sans">7b. Sidebar Navigation</h3>
                            <div className="flex gap-8 bg-[#F9FAFB] p-6 rounded-xl border border-[#E5E7EB]">
                                <div className="relative h-[600px] border border-neutral-200 rounded-lg overflow-hidden shadow-sm flex bg-white mix-blend-multiply">
                                    <Sidebar expanded={false} />
                                    <Sidebar expanded={true} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest font-sans">7c. Tab Navigation</h3>
                            <div className="border border-[#E5E7EB] rounded-lg overflow-hidden w-fit">
                                <Tabs />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest font-sans">7d. Bottom Navigation (Mobile)</h3>
                            <div className="max-w-[375px] border border-[#E5E7EB] rounded-[24px] overflow-hidden relative h-[120px] bg-[#F9FAFB] shadow-sm mx-auto">
                                <div className="absolute bottom-0 w-full">
                                    <BottomNav />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 8 — QUESTION CARD & ANSWER OPTIONS */}
                <section className="space-y-8">
                    <SectionTitle num="8" title="Question Card & Answer Options" subtitle="Core assessment interface." />
                    <div className="flex flex-col gap-8 w-full">
                        <QuestionCard status="default" />
                        <QuestionCard status="answered" />
                    </div>
                </section>

                {/* SECTION 9 — FLASHCARD COMPONENT */}
                <section className="space-y-8">
                    <SectionTitle num="9" title="Flashcard Component" subtitle="Spaced repetition learning cards." />
                    <div className="flex gap-8 flex-wrap justify-center bg-[#F9FAFB] p-12 rounded-[16px] border border-[#E5E7EB] overflow-hidden">
                        <Flashcard />
                    </div>
                </section>

                {/* SECTION 10 — AI TUTOR CHAT */}
                <section className="space-y-8">
                    <SectionTitle num="10" title="AI Tutor Chat" subtitle="Claude Opus powered conversational interface." />
                    <div className="w-full max-w-[800px]">
                        <Chat />
                    </div>
                </section>

                {/* SECTION 11 — PEÇA PROCESSUAL EDITOR */}
                <section className="space-y-8">
                    <SectionTitle num="11" title="Peça Processual Editor" subtitle="Dual-pane editor with AI feedback." />
                    <PecaEditor />
                </section>

                {/* SECTION 12 — EXAM / SIMULATION MODE */}
                <section className="space-y-8">
                    <SectionTitle num="12" title="Exam / Simulation Mode" subtitle="Immersive full-screen assessment layout." />
                    <div className="bg-[#F9FAFB] p-8 -mx-8 rounded-[20px] border border-[#E5E7EB]">
                        <ExamMode />
                    </div>
                </section>

                {/* SECTION 13 — PROGRESS & STATS COMPONENTS */}
                <section className="space-y-8">
                    <SectionTitle num="13" title="Progress & Stats Components" subtitle="KPIs, progress bars, and data visualization." />
                    <StatsCards />
                    <DiagnosticBanner />
                </section>

                {/* SECTION 14 — STUDY PLAN & CALENDAR */}
                <section className="space-y-8">
                    <SectionTitle num="14" title="Study Plan & Calendar" subtitle="Scheduling and task management." />
                    <StudyPlan />
                </section>

                {/* SECTION 15 — STREAK & GAMIFICATION */}
                <section className="space-y-8">
                    <SectionTitle num="15" title="Streak & Gamification" subtitle="Engagement and progression elements." />
                    <Gamification />
                </section>

                {/* SECTION 16 — LEGAL TEXT RENDERER */}
                <section className="space-y-8">
                    <SectionTitle num="16" title="Legal Text Renderer" subtitle="Optimized typography for reading legislation." />
                    <LegalText />
                </section>

                {/* SECTION 17 — NOTIFICATIONS & TOASTS */}
                <section className="space-y-8">
                    <SectionTitle num="17" title="Notifications & Toasts" subtitle="System alerts and status messages." />

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Toasts */}
                        <div className="flex-1 flex flex-col gap-4 bg-white p-8 rounded-[16px] shadow-sm border border-[#E5E7EB] items-center">
                            <Toast variant="success" title="Flashcard dominado!" message="Intervalo atualizado para 7 dias." />
                            <Toast variant="error" title="Envio falhou" message="Verifique sua conexão." primaryAction="Tentar novamente" />
                            <Toast variant="warning" title="Prova em 3 dias" message="Direito Tributário abaixo de 50%." primaryAction="Ver plano" />
                            <Toast variant="info" title="Nova lei disponível" message="Lei 15.295/2025 foi indexada no sistema." />
                        </div>

                        {/* Inline Alerts & Notification List */}
                        <div className="flex-1 flex flex-col gap-8">
                            <div className="flex flex-col gap-3">
                                <Alert variant="warning" title="Atenção" message="Sua sequência de estudos será encerrada hoje se não completar a sessão planejada." />
                                <Alert variant="info" title="Dica" message="O Tutor IA está otimizado para a 2ª fase nas disciplinas selecionadas." />
                            </div>

                            <div className="w-full bg-white rounded-[16px] shadow-sm border border-[#E5E7EB] max-w-[400px]">
                                <div className="px-5 py-4 border-b border-[#F3F4F6] flex justify-between items-center">
                                    <h3 className="font-bold text-[#111827]">Notificações</h3>
                                    <span className="text-[12px] text-[#7C3AED] font-semibold cursor-pointer">Marcar todas lidas</span>
                                </div>
                                <div className="flex flex-col divide-y divide-[#F3F4F6]">
                                    <div className="p-4 flex gap-3 hover:bg-[#F9FAFB] cursor-pointer bg-[#F5F0FF] transition-colors relative">
                                        <div className="absolute left-2 top-6 w-2 h-2 rounded-full bg-[#3B82F6]" />
                                        <div className="w-10 h-10 rounded-full bg-[#E5E7EB] shrink-0 ml-2 overflow-hidden">
                                            <img src="https://ui-avatars.com/api/?name=Prep&background=7C3AED&color=fff" alt="" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[14px] text-[#111827] leading-snug font-medium mb-1">Novo Simulado disponível — 46º Exame Completo</p>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[12px] text-[#9CA3AF]">há 5 min</span>
                                                <span className="text-[12px] font-bold text-[#7C3AED]">Iniciar</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 flex gap-3 hover:bg-[#F9FAFB] cursor-pointer transition-colors relative">
                                        <div className="w-10 h-10 rounded-full bg-[#DCFCE7] text-[#15803D] shrink-0 flex items-center justify-center ml-2">
                                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[14px] text-[#374151] leading-snug mb-1">Meta semanal atingida! 150 questões respondidas.</p>
                                            <span className="text-[12px] text-[#9CA3AF]">há 2h</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 18 — MODALS & OVERLAYS */}
                <section className="space-y-8">
                    <SectionTitle num="18" title="Modals & Overlays" subtitle="Dialogs for critical flows." />
                    <Modals />
                </section>

                {/* SECTION 19 — DATA TABLES & LISTS */}
                <section className="space-y-8">
                    <SectionTitle num="19" title="Data Tables & Lists" subtitle="Information density components." />
                    <Lists />
                </section>

                {/* SECTION 20 — ONBOARDING FLOW COMPONENTS */}
                <section className="space-y-8">
                    <SectionTitle num="20" title="Onboarding Flow Components" subtitle="Steps and selection cards." />
                    <div className="bg-[#F9FAFB] p-8 -mx-8 rounded-[20px] border border-[#E5E7EB]">
                        <Onboarding />
                    </div>
                </section>

                {/* SECTION 21 — AVATARS & USER ELEMENTS */}
                <section className="space-y-8">
                    <SectionTitle num="21" title="Avatars & User Elements" subtitle="Visual representation of users and status." />
                    {/* Same content as before for avatars */}
                    <div className="bg-white p-8 rounded-[16px] shadow-sm border border-[#E5E7EB] flex flex-col gap-8">
                        <div className="flex items-end gap-6 flex-wrap">
                            <Avatar size="xs" initials="JS" groupIndex={0} />
                            <Avatar size="sm" initials="JS" groupIndex={1} />
                            <Avatar size="md" initials="JS" groupIndex={2} />
                            <Avatar size="lg" initials="JS" groupIndex={3} />
                            <Avatar size="xl" initials="JS" groupIndex={4} />
                            <Avatar size="2xl" initials="JS" groupIndex={0} />
                        </div>
                        <div className="flex items-center gap-6">
                            <Avatar size="md" initials="JS" status="online" groupIndex={1} />
                            <Avatar size="md" initials="JS" status="offline" groupIndex={2} />
                            <Avatar size="md" initials="JS" status="busy" groupIndex={3} />
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex">
                                <Avatar size="md" initials="A" groupIndex={0} />
                                <Avatar size="md" initials="B" groupIndex={1} />
                                <Avatar size="md" initials="C" groupIndex={2} />
                                <Avatar size="md" initials="D" groupIndex={3} />
                                <Avatar size="md" initials="E" groupIndex={4} />
                                <div className="w-10 h-10 rounded-full bg-[#E5E7EB] flex items-center justify-center border-2 border-white -ml-2 z-10 text-xs font-bold text-[#6B7280] font-sans">+12</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 22 — DROPDOWN & SELECT */}
                <section className="space-y-8">
                    <SectionTitle num="22" title="Dropdown & Select & Toggle" subtitle="Interactions and states." />
                    <div className="flex gap-12 bg-white p-8 rounded-[16px] shadow-sm border border-[#E5E7EB]">

                        {/* 22a. Dropdown Menu */}
                        <div className="w-[280px]">
                            <div className="w-full bg-white rounded-[12px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),_0_4px_6px_-2px_rgba(0,0,0,0.05)] border border-[#E5E7EB] overflow-hidden">
                                <div className="px-4 py-3 bg-[#F9FAFB] border-b border-[#F3F4F6]">
                                    <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-widest">Filtrar Por</span>
                                </div>
                                <div className="flex flex-col font-sans">
                                    <div className="h-[44px] px-4 flex items-center justify-between text-[#7C3AED] bg-[#F5F0FF] cursor-pointer">
                                        <span className="text-[14px] font-medium">Todas as Disciplinas</span>
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    </div>
                                    <div className="h-[44px] px-4 flex items-center text-[#374151] hover:bg-[#F9FAFB] cursor-pointer transition-colors">
                                        <span className="text-[14px] font-medium">Direito Civil</span>
                                    </div>
                                    <div className="h-[44px] px-4 flex items-center text-[#374151] hover:bg-[#F9FAFB] cursor-pointer transition-colors">
                                        <span className="text-[14px] font-medium">Direito Penal</span>
                                    </div>
                                    <div className="h-[44px] px-4 flex items-center text-[#374151] hover:bg-[#F9FAFB] cursor-pointer transition-colors">
                                        <span className="text-[14px] font-medium">Dir. Constitucional</span>
                                    </div>
                                    <div className="h-[1px] bg-[#E5E7EB] w-full my-1" />
                                    <div className="h-[44px] px-4 flex items-center text-[#374151] hover:bg-[#F9FAFB] cursor-pointer transition-colors">
                                        <span className="text-[14px] font-medium">Apenas Erradas</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 22b. Toggle Switch */}
                        <div className="flex-1 flex flex-col gap-6">
                            <Toggle label="Modo Escuro" />
                            <Toggle label="Notificações" on={true} />
                            <Toggle label="Modo Prova" on={true} helperText="Desativa o tutor e dicas durante os simulados." />
                        </div>

                    </div>
                </section>

                {/* SECTION 23 — PLAN CARDS (B2C PRICING) */}
                <section className="space-y-8">
                    <SectionTitle num="23" title="Plan Cards (B2C Pricing)" subtitle="Subscription tiers." />
                    <div className="bg-[#111827] p-8 -mx-8 rounded-[24px] overflow-hidden">
                        <div className="flex items-center justify-center mb-8 gap-4">
                            <span className="text-white text-[18px] font-bold">Mensal</span>
                            <div className="w-[56px] h-[32px] bg-[#7C3AED] rounded-full flex items-center justify-end px-1 border-2 border-transparent">
                                <div className="w-[24px] h-[24px] bg-white rounded-full shadow-sm" />
                            </div>
                            <span className="text-[#9CA3AF] text-[18px] font-bold">Anual <span className="text-[#BFDF2A] text-[12px] uppercase ml-2 px-2 py-0.5 rounded-full border border-[#BFDF2A]">-51%</span></span>
                        </div>
                        <PlanCards />
                    </div>
                </section>

                {/* SECTION 24 — B2B COMPONENTS */}
                <section className="space-y-8">
                    <SectionTitle num="24" title="B2B Dashboard Components" subtitle="Institutional views and reports." />
                    <B2BDashboard />
                </section>

                {/* SECTION 25 — EMPTY STATES & LOADING */}
                <section className="space-y-8">
                    <SectionTitle num="25" title="Empty States & Skeletons" subtitle="Placeholders and loading feedback." />
                    <div className="bg-[#F9FAFB] p-8 -mx-8 rounded-[20px] border border-[#E5E7EB]">
                        <EmptyStates />
                    </div>
                </section>

                {/* SECTION 26 — M13 ADAPTIVE LESSON (AULA TEXTUAL) */}
                <section className="space-y-8">
                    <SectionTitle num="26" title="M13 Adaptive Lesson (Aula Textual)" subtitle="Pre-assessment content delivery." />
                    <AdaptiveLesson />
                </section>


            </div>
        </div>
    )
}

function SectionTitle({ num, title, subtitle }) {
    return (
        <div className="border-l-[4px] border-[#BFDF2A] pl-5 mb-8">
            <h2 className="text-[1.5rem] font-bold font-sans text-[#111827]">
                <span className="text-[#9CA3AF] font-bold mr-2 text-[1.25rem]">Seção {num}.</span> {title}
            </h2>
            {subtitle && <p className="text-[0.875rem] text-[#6B7280] mt-1 font-sans">{subtitle}</p>}
        </div>
    )
}

// Keep the existing ColorWedge
function ColorWedge({ title, colors }) {
    return (
        <div className="rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden">
            <div className="p-4 font-bold text-[#111827] border-b border-[#F3F4F6] text-[14px] uppercase tracking-widest">{title}</div>
            <div className="flex flex-col">
                {colors.map((c, i) => (
                    <div key={i} className={`h-12 flex justify-between items-center px-4 ${c.class} ${c.textClass} text-sm font-sans font-medium`}>
                        <span>{c.weight}</span>
                        <span className="opacity-80 font-mono text-xs">{c.hex}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App
