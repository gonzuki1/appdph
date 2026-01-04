import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

// Smaller, self-contained components defined outside the main component function
const StatCard: React.FC<{ icon: string; title: string; current: number; goal: number; label: string; actionButton?: React.ReactNode; isHighlighted?: boolean; }> = ({ icon, title, current, goal, label, actionButton, isHighlighted = false }) => {
    const percentage = goal > 0 ? (current / goal) * 100 : 0;
    return (
        <div className={`bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col gap-3 group hover:border-primary/50 transition-colors relative ${isHighlighted ? 'ring-1 ring-primary/30' : ''}`}>
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-2 text-text-muted">
                    <span className="material-symbols-outlined text-[20px]">{icon}</span>
                    <span className="text-sm font-medium">{title}</span>
                </div>
                <span className="text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">Diario</span>
            </div>
            <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-text-main dark:text-white">{current}</span>
                <span className="text-lg text-text-muted">/ {goal}</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2 mt-auto">
                <div className="bg-primary h-2 rounded-full" style={{width: `${percentage}%`}}></div>
            </div>
            {actionButton ? actionButton : <p className="text-xs text-text-muted mt-1 font-medium">{label}</p>}
        </div>
    );
};

const GoalProgress: React.FC<{ title: string; subtitle: string; current: number; goal: number; isCompleted?: boolean }> = ({ title, subtitle, current, goal, isCompleted = false }) => {
    const percentage = goal > 0 ? (current / goal) * 100 : 0;
    return (
        <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-text-main dark:text-white">{title}</span>
                    {isCompleted ? <span className="text-xs text-primary font-medium">{subtitle}</span> : <span className="text-xs text-text-muted">{subtitle}</span>}
                </div>
                {isCompleted ? (
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                        <span className="text-sm font-bold text-primary">{current} <span className="font-normal opacity-70">/ {goal}</span></span>
                    </div>
                ) : (
                    <span className="text-sm font-bold text-text-main dark:text-white">{current} <span className="text-text-muted font-normal">/ {goal}</span></span>
                )}
            </div>
            <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${isCompleted ? 'bg-primary' : 'bg-gradient-to-r from-green-400 to-primary'}`} style={{width: `${percentage}%`}}></div>
            </div>
        </div>
    );
};


const DashboardPage: React.FC = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const statsData = [
        { icon: 'contacts', title: 'Contactos', current: 12, goal: 20, label: '60% Completado' },
        { icon: 'calendar_month', title: 'Citas', current: 2, goal: 5, label: '40% Completado' },
        { icon: 'present_to_all', title: 'Demos', current: 1, goal: 2, label: '', isHighlighted: true,
            actionButton: (
                 <button className="mt-2 flex items-center justify-center w-full gap-2 px-3 py-2 bg-yellow-50 dark:bg-yellow-900/20 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-xs font-bold rounded-lg transition-colors border border-yellow-200 dark:border-yellow-800/50">
                    <span className="material-symbols-outlined text-[16px]">lightbulb</span>
                    Manejo de Objeciones
                </button>
            )
        },
        { icon: 'handshake', title: 'Cierres', current: 0, goal: 1, label: 'Aún sin cierres' }
    ];
    
    const goalsData = [
        { title: 'Ventas de Autos', subtitle: 'Meta crítica para bonificación', current: 2, goal: 4 },
        { title: 'Ventas de Motos', subtitle: 'Producto secundario', current: 0, goal: 1 },
        { title: 'Invitados Calificados', subtitle: '¡Completado! 🎉', current: 1, goal: 1, isCompleted: true }
    ];

    return (
        <div className="flex h-screen w-full overflow-hidden">
            <Sidebar />

            {/* Mobile Sidebar Overlay */}
            {mobileMenuOpen && (
                <div className="absolute inset-0 z-50 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
                    <div className="w-64 bg-white dark:bg-surface-dark h-full p-6 flex flex-col gap-6" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center pb-6 border-b border-gray-100 dark:border-gray-700">
                            <div className="flex items-center gap-3">
                                <div className="bg-center bg-no-repeat bg-cover rounded-full size-10" 
                                    style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCG3Pp7fGl1tn5SXNHeBf0FHvATmLKBk_d_wriyfl58cGc_Jj9Afne7D0npiFYeKz9N-RE_RS1UZ3anucyHE2qAH38IkixztZu7DucZXgi-1f6JXPLZWeL-c-Hvc5C5D-9NIVQcvCVE6BS46fFO9u7ByAl7ul7Z4yt8wpzDwA3zM3nasE12QA1nwu_cMKAjHZ7Fnr2jv-ThQfNrN1jACTgM3WAApc_WtQeLeXRpseCvNQS3DMKpzlBh0OTrAIj7rGIwP06ueqWr9uY")'}}>
                                </div>
                                <span className="font-bold">Juan Pérez</span>
                            </div>
                            <button onClick={() => setMobileMenuOpen(false)}><span className="material-symbols-outlined">close</span></button>
                        </div>
                        <nav className="flex flex-col gap-2">
                            <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive ? 'bg-primary/10 text-primary' : 'text-text-muted hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                                <span className="material-symbols-outlined">dashboard</span>
                                <p className="text-sm font-medium">Panel Principal</p>
                            </NavLink>
                            <NavLink to="/career" onClick={() => setMobileMenuOpen(false)} className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive ? 'bg-primary/10 text-primary' : 'text-text-muted hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                                <span className="material-symbols-outlined">work</span>
                                <p className="text-sm font-medium">Carrera</p>
                            </NavLink>
                        </nav>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-y-auto relative">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800 sticky top-0 z-20">
                    <div className="flex items-center gap-3">
                        <div className="bg-center bg-no-repeat bg-cover rounded-full size-8" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBv9SK7vMYy0lrvu4ewCa0xe5W4a90EHd7C6si_R31H7bk1tmneXRS4z1sstjna8mtTOZ7w3fW1Rd1YSj5xmwKZeRjQRXc-dRNZFJsOhgzTuWlgFbHCRx-nfHCRSURbndl4fw9iJFMtzdCNW26bqLJFSnuZrby2xGqCI5G3YAoJUYDKj9dGKadQ0-6aTIi5QrEpabhIN4tayyjHg9HDWEG2zU6kUr1FaFXn39lm5o-fN8LMAxZdJ6QTSOVsJKkKbdz4qGceEANmZa0")'}}></div>
                        <span className="font-bold text-sm">Juan Pérez</span>
                    </div>
                    <button className="text-text-main dark:text-white" onClick={() => setMobileMenuOpen(true)}>
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>

                {/* Dashboard Content Container */}
                <div className="max-w-7xl mx-auto w-full p-4 md:p-8 lg:p-10 flex flex-col gap-8">
                    {/* Page Heading */}
                    <header className="flex flex-wrap justify-between items-end gap-4">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-3xl md:text-4xl font-black text-text-main dark:text-white tracking-tight">Hola, Juan 👋</h1>
                            <p className="text-text-muted dark:text-gray-400 text-base font-normal">Resumen de tu actividad hoy, <span className="text-text-main dark:text-white font-semibold">24 de Octubre</span>.</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 dark:bg-primary/20 rounded-full border border-primary/20 text-xs font-bold text-green-800 dark:text-green-300">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            EN LÍNEA
                        </div>
                    </header>

                    {/* Daily Activity Funnel (Stats) */}
                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {statsData.map(stat => <StatCard key={stat.title} {...stat} />)}
                    </section>

                    {/* Second Row: Goals & Dynamic Widgets */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Weekly Goals Chart */}
                        <section className="lg:col-span-2 bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm p-6 md:p-8">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold text-text-main dark:text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">flag</span>
                                    Progreso de Metas Semanales
                                </h2>
                                <button className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Ver Todo</button>
                            </div>
                            <div className="flex flex-col gap-8">
                                {goalsData.map(goal => <GoalProgress key={goal.title} {...goal} />)}
                            </div>
                        </section>

                        {/* Right Column: Income & CTA */}
                        <div className="flex flex-col gap-6">
                            {/* Income Projection */}
                            <section className="bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm p-6 relative overflow-hidden">
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
                                <h3 className="text-sm font-medium text-text-muted mb-2">Proyección de Ingresos (Semanal)</h3>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-4xl font-black text-text-main dark:text-white tracking-tight">$1,250<span className="text-2xl text-text-muted">.00</span></span>
                                </div>
                                <div className="flex items-center gap-1 text-sm text-primary font-bold bg-primary/10 w-fit px-2 py-1 rounded">
                                    <span className="material-symbols-outlined text-sm">trending_up</span>
                                    +15% vs semana pasada
                                </div>
                            </section>
                            
                            {/* Dynamic Call to Action */}
                            <section className="flex-1 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg p-6 flex flex-col justify-between text-white relative overflow-hidden border border-gray-700">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-3 text-primary">
                                        <span className="material-symbols-outlined animate-pulse">bolt</span>
                                        <span className="text-xs font-bold uppercase tracking-wider">Acción Prioritaria</span>
                                    </div>
                                    <h3 className="text-xl font-bold leading-tight mb-2">Tienes 3 citas sin confirmar para mañana.</h3>
                                    <p className="text-gray-400 text-sm">Asegura tu agenda contactando a los clientes ahora para evitar cancelaciones.</p>
                                </div>
                                <button className="mt-6 w-full bg-primary hover:bg-primary-hover text-gray-900 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:translate-y-[-2px] shadow-[0_4px_14px_0_rgba(19,236,91,0.39)]">
                                    <span>Confirmar Citas Ahora</span>
                                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </button>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardPage;
