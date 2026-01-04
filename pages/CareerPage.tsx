import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const roadmapSteps = [
    { month: 1, title: 'Fundación y Hábitos', icon: 'check', status: 'Completed' },
    { month: 2, title: 'Crecimiento Individual', icon: 'hourglass_top', status: 'In Progress' },
    { month: 3, title: 'Construcción de Equipo', icon: 'groups', status: 'Locked' },
    { month: 4, title: 'Ascenso a Supervisor', icon: 'military_tech', status: 'Locked' },
    { month: 5, title: 'Consolidación', icon: 'verified', status: 'Locked' },
    { month: 6, title: 'Multiplicación', icon: 'rocket_launch', status: 'Locked' },
];

const kpiItems = [
    { text: 'Lograr 15 ventas nuevas', completed: true },
    { text: 'Mantener retención > 90%', completed: false },
    { text: 'Generar 50 leads calificados', completed: false },
];

const habitItems = [
    { text: 'Registro diario en CRM', completed: true },
    { text: 'Asistencia puntual a juntas', completed: true },
    { text: 'Lectura de 1 libro de ventas', completed: false },
];

const DesktopRoadmapStep: React.FC<typeof roadmapSteps[0]> = ({ month, title, icon, status }) => {
    const isCompleted = status === 'Completed';
    const isInProgress = status === 'In Progress';
    const isLocked = status === 'Locked';

    return (
        <div className={`flex flex-col items-center gap-4 group cursor-pointer w-40 ${isLocked ? 'opacity-60 hover:opacity-100' : ''} transition-opacity`}>
            <div className="relative z-10">
                {isInProgress && <div className="absolute -inset-2 bg-primary/20 rounded-full animate-pulse"></div>}
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_0_4px_var(--shadow-color)] transition-transform group-hover:scale-110 ${
                    isCompleted ? 'bg-primary text-neutral-dark' : 
                    isInProgress ? 'bg-neutral-dark dark:bg-white text-primary dark:text-neutral-dark border-4 border-primary' : 
                    'bg-neutral-light dark:bg-white/10 text-secondary-text dark:text-gray-500 group-hover:border-primary/50 border-2 border-transparent'
                }`}>
                    <span className="material-symbols-outlined text-2xl font-bold">{icon}</span>
                </div>
            </div>
            <div className="text-center">
                <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                    isCompleted || isInProgress ? 'text-primary' : 'text-secondary-text dark:text-gray-500'
                }`}>
                    {status === 'Completed' ? 'Completado' : status === 'In Progress' ? 'En Progreso' : 'Bloqueado'}
                </p>
                <h4 className="font-bold text-neutral-dark dark:text-white">Mes {month}</h4>
                <p className="text-xs text-secondary-text dark:text-gray-400 mt-1">{title}</p>
            </div>
        </div>
    );
};

const MobileRoadmapStep: React.FC<typeof roadmapSteps[0]> = ({ month, title, icon, status }) => {
    const isCompleted = status === 'Completed';
    const isInProgress = status === 'In Progress';
    const isLocked = status === 'Locked';
    const effectiveIcon = isLocked ? 'lock' : icon;

    return (
        <div className={`relative pl-6 ${isLocked ? 'opacity-60' : ''}`}>
             <div className={`absolute -left-[19px] top-0 w-9 h-9 rounded-full flex items-center justify-center shadow-[0_0_0_4px_var(--shadow-color)] ${
                isCompleted ? 'bg-primary text-neutral-dark' : 
                isInProgress ? 'bg-neutral-dark dark:bg-white border-2 border-primary text-primary dark:text-neutral-dark' : 
                'bg-neutral-light dark:bg-white/10 text-secondary-text dark:text-gray-500'
             }`}>
                <span className="material-symbols-outlined text-sm font-bold">{effectiveIcon}</span>
            </div>
            <h4 className="font-bold text-neutral-dark dark:text-white">Mes {month}: {title}</h4>
            { (isCompleted || isInProgress) &&
                <span className={`inline-block px-2 py-0.5 mt-1 rounded text-xs font-bold ${
                    isCompleted ? 'bg-primary/20 text-primary' : 'bg-primary text-neutral-dark'
                }`}>
                    {isCompleted ? 'Completado' : 'En Progreso'}
                </span>
            }
        </div>
    );
};


const CareerPage: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col" style={{'--shadow-color': '#f6f8f6'} as React.CSSProperties}>
          <div className="dark" style={{'--shadow-color': '#102216'} as React.CSSProperties}></div>

            {/* Top Navigation */}
            <header className="sticky top-0 z-30 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-border-color dark:border-white/10 px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center text-primary bg-background-dark/5 rounded-md dark:bg-white/10">
                            <span className="material-symbols-outlined">trending_up</span>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-dark dark:text-white">DPH Career Tracker</h1>
                    </Link>
                    <nav className="hidden md:flex items-center gap-8">
                        <NavLink to="/" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</NavLink>
                        <NavLink to="/career" className="text-sm font-bold text-primary">Mi Carrera</NavLink>
                        <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Entrenamiento</a>
                        <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Equipo</a>
                    </nav>
                    <div className="flex items-center gap-4">
                        <button className="hidden sm:flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-neutral-dark transition-transform hover:scale-105">
                            Perfil
                        </button>
                        <div className="w-10 h-10 rounded-full bg-cover bg-center border-2 border-primary/20" 
                             style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAQk5PE6MkgoZymeMWtpzgdycTru1Hj6nMIvcRpMo9A3DErce0oRNnImQ7KAJDZNLr2jDcTnvedt8pYu7SB-oDBwzJWSvWlYK6LjixTRoTltMRYdY6ct5cOPX1dcLauY5SjQk7TKRbOF85rmkQwFT6A_9RJL-z-u-iKfElf2-tj6mPUifL9HZoxLvO7NCrOqban5eU-2N13wUZ5msq8ZPIv_XVacD5zVhw9Ot_FRgxE5rldBN_S8bUwgRKu9p0GJNg09-xcF9B7w04')"}}>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Page Heading */}
                <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border-color dark:border-white/10">
                    <div className="space-y-2 max-w-2xl">
                        <div className="flex items-center gap-2 text-primary font-medium text-sm uppercase tracking-wider mb-1">
                            <span className="material-symbols-outlined text-lg">route</span>
                            <span>Tu Mapa de Éxito</span>
                        </div>
                        <h2 className="text-4xl font-black text-neutral-dark dark:text-white leading-tight">Tu Plan de Carrera y Desarrollo</h2>
                        <p className="text-secondary-text dark:text-gray-400 text-lg">Visualiza tu camino hacia el éxito en 6 meses. Completa objetivos para desbloquear nuevas fases y recompensas.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="h-11 px-6 rounded-xl bg-neutral-light dark:bg-white/10 hover:bg-neutral-200 dark:hover:bg-white/20 text-neutral-dark dark:text-white font-bold text-sm transition-colors flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">calendar_today</span>
                            Ver Tareas de Hoy
                        </button>
                    </div>
                </section>

                {/* Stats Overview */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-white/5 rounded-xl border border-border-color dark:border-white/10 p-6 flex flex-col gap-1 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><span className="material-symbols-outlined text-6xl text-neutral-dark dark:text-white">badge</span></div>
                        <p className="text-sm font-medium text-secondary-text dark:text-gray-400 uppercase tracking-wide">Nivel Actual</p>
                        <span className="text-2xl font-bold text-neutral-dark dark:text-white">Vendedor Junior</span>
                        <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium bg-primary/10 w-fit px-2 py-1 rounded"><span className="material-symbols-outlined text-sm">trending_up</span><span>Top 15% del equipo</span></div>
                    </div>
                    <div className="bg-white dark:bg-white/5 rounded-xl border border-border-color dark:border-white/10 p-6 flex flex-col gap-1 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><span className="material-symbols-outlined text-6xl text-neutral-dark dark:text-white">donut_large</span></div>
                        <p className="text-sm font-medium text-secondary-text dark:text-gray-400 uppercase tracking-wide">Progreso General</p>
                        <div className="flex items-end gap-2"><span className="text-4xl font-bold text-neutral-dark dark:text-white">35%</span><span className="text-sm text-secondary-text dark:text-gray-400 mb-1">completado</span></div>
                        <div className="w-full bg-neutral-light dark:bg-white/10 h-2 rounded-full mt-4 overflow-hidden"><div className="bg-primary h-full rounded-full" style={{width: '35%'}}></div></div>
                    </div>
                    <div className="bg-white dark:bg-white/5 rounded-xl border-2 border-primary/50 dark:border-primary/50 p-6 flex flex-col gap-1 shadow-sm relative overflow-hidden bg-gradient-to-br from-white to-primary/5 dark:from-white/5 dark:to-primary/10">
                        <div className="absolute top-0 right-0 p-4 text-primary opacity-20"><span className="material-symbols-outlined text-6xl">flag</span></div>
                        <p className="text-sm font-medium text-primary uppercase tracking-wide">Fase Activa</p>
                        <span className="text-2xl font-bold text-neutral-dark dark:text-white leading-tight">Mes 2: Crecimiento</span>
                        <span className="text-sm text-secondary-text dark:text-gray-400 mt-1">En Curso - 12 días restantes</span>
                        <button className="mt-4 text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">Continuar Actividades<span className="material-symbols-outlined text-sm">arrow_forward</span></button>
                    </div>
                </section>

                {/* Visual Roadmap Container */}
                <section className="bg-white dark:bg-white/5 rounded-2xl border border-border-color dark:border-white/10 p-8 shadow-sm">
                    <div className="flex flex-col gap-2 mb-8">
                        <h3 className="text-xl font-bold text-neutral-dark dark:text-white">Mapa de Trayectoria</h3>
                        <p className="text-secondary-text dark:text-gray-400 text-sm">Haz clic en los nodos para ver detalles de cada mes.</p>
                    </div>
                    {/* Desktop Horizontal Timeline */}
                    <div className="hidden lg:flex relative justify-between items-start pb-12 px-4">
                        <div className="absolute top-[26px] left-0 w-full h-1 bg-neutral-light dark:bg-white/10 rounded-full"></div>
                        <div className="absolute top-[26px] left-0 w-[28%] h-1 bg-primary rounded-full transition-all duration-1000"></div>
                        {roadmapSteps.map(step => <DesktopRoadmapStep key={step.month} {...step} />)}
                    </div>
                    {/* Mobile Vertical Timeline */}
                    <div className="lg:hidden flex flex-col pl-4 border-l-2 border-border-color dark:border-white/10 relative space-y-8">
                        <div className="absolute left-[-2px] top-0 w-[2px] h-[30%] bg-primary"></div>
                        {roadmapSteps.slice(0, 4).map(step => <MobileRoadmapStep key={step.month} {...step} />)}
                    </div>
                    
                    {/* Expanded Detail View (Active Month) */}
                    <div className="mt-12 pt-8 border-t border-border-color dark:border-white/10 animate-fade-in-up">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-primary text-sm font-bold uppercase tracking-wider mb-1 block">Fase Actual</span>
                                <h3 className="text-2xl font-black text-neutral-dark dark:text-white">Detalles del Mes 2: Crecimiento Individual</h3>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* KPI Card */}
                            <div className="bg-background-light dark:bg-white/5 p-5 rounded-xl border border-border-color dark:border-white/10 hover:border-primary/30 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center"><span className="material-symbols-outlined">target</span></div>
                                    <h4 className="font-bold text-neutral-dark dark:text-white">Objetivos de Venta</h4>
                                </div>
                                <ul className="space-y-3">
                                    {kpiItems.map(item => (
                                        <li key={item.text} className="flex items-start gap-3 text-sm">
                                            {item.completed ? <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span> : <div className="w-[18px] h-[18px] rounded-full border-2 border-border-color flex-shrink-0 mt-0.5"></div>}
                                            <span className={`text-neutral-dark dark:text-gray-300 ${item.completed ? 'line-through decoration-slate-400' : ''}`}>{item.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {/* Habits Card */}
                            <div className="bg-background-light dark:bg-white/5 p-5 rounded-xl border border-border-color dark:border-white/10 hover:border-primary/30 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 flex items-center justify-center"><span className="material-symbols-outlined">fitness_center</span></div>
                                    <h4 className="font-bold text-neutral-dark dark:text-white">Hábitos Clave</h4>
                                </div>
                                <ul className="space-y-3">
                                    {habitItems.map(item => (
                                        <li key={item.text} className="flex items-start gap-3 text-sm">
                                            {item.completed ? <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span> : <div className="w-[18px] h-[18px] rounded-full border-2 border-border-color flex-shrink-0 mt-0.5"></div>}
                                            <span className={`text-neutral-dark dark:text-gray-300 ${item.completed ? 'line-through decoration-slate-400' : ''}`}>{item.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {/* Reward Card */}
                            <div className="bg-gradient-to-br from-primary/10 to-transparent p-5 rounded-xl border border-primary/20 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-lg bg-primary text-neutral-dark flex items-center justify-center shadow-md"><span className="material-symbols-outlined">emoji_events</span></div>
                                        <h4 className="font-bold text-neutral-dark dark:text-white">Recompensa Final</h4>
                                    </div>
                                    <p className="text-sm text-secondary-text dark:text-gray-400 mb-4">Al completar este mes desbloquearás:</p>
                                    <div className="bg-white dark:bg-black/20 rounded-lg p-3 flex items-center gap-3 mb-4">
                                        <span className="material-symbols-outlined text-yellow-500 text-3xl">workspace_premium</span>
                                        <div>
                                            <p className="font-bold text-sm text-neutral-dark dark:text-white">Insignia "Rising Star"</p>
                                            <p className="text-xs text-secondary-text dark:text-gray-400">+ Bono de Productividad</p>
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full py-2.5 rounded-lg bg-primary text-neutral-dark font-bold text-sm shadow-md hover:brightness-105 transition-all active:scale-95">Registrar Avance</button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default CareerPage;
