import React, { useState, useMemo } from 'react';
import Sidebar from '../components/Sidebar';

interface Habit {
  id: number;
  text: string;
  scope: string;
  // Clave: 'YYYY-MM-DD', Valor: boolean
  completions: Record<string, boolean>;
  streak: number;
}

// Helper para obtener fechas pasadas para datos de ejemplo
const getPastDate = (daysAgo: number): string => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
};


const initialHabits: Habit[] = [
  { id: 1, text: 'Hacer 20 llamadas en frío', scope: 'Ventas', completions: { [getPastDate(0)]: true, [getPastDate(1)]: true, [getPastDate(2)]: true }, streak: 12 },
  { id: 2, text: 'Enviar 5 correos de seguimiento', scope: 'Ventas', completions: { [getPastDate(1)]: true }, streak: 0 },
  { id: 3, text: 'Leer 1 capítulo de "Véndele a la Mente"', scope: 'Desarrollo', completions: { [getPastDate(0)]: true, [getPastDate(2)]: true }, streak: 3 },
  { id: 4, text: 'Meditar por 10 minutos', scope: 'Salud', completions: { }, streak: 5 },
];

const initialScopes: string[] = ['Ventas', 'Desarrollo', 'Salud'];

const formatDate = (date: Date): string => date.toISOString().split('T')[0];

const HabitsPage: React.FC = () => {
    const [habits, setHabits] = useState<Habit[]>(initialHabits);
    const [scopes, setScopes] = useState<string[]>(initialScopes);
    const [selectedDate, setSelectedDate] = useState(new Date());
    
    const [newHabitText, setNewHabitText] = useState('');
    const [selectedScope, setSelectedScope] = useState(scopes[0]);
    const [newScopeText, setNewScopeText] = useState('');
    
    const [viewDate, setViewDate] = useState(new Date());


    const handleAddHabit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newHabitText.trim() === '') return;
        const newHabit: Habit = {
            id: Date.now(),
            text: newHabitText,
            scope: selectedScope,
            completions: {},
            streak: 0,
        };
        setHabits([...habits, newHabit]);
        setNewHabitText('');
    };

    const handleAddScope = (e: React.FormEvent) => {
        e.preventDefault();
        if (newScopeText.trim() === '' || scopes.includes(newScopeText)) return;
        setScopes([...scopes, newScopeText]);
        setNewScopeText('');
    };
    
    const calculateStreak = (completions: Record<string, boolean>): number => {
        let streak = 0;
        const today = new Date();
        // Si no se completó hoy, la racha se basa en los días anteriores.
        if (!completions[formatDate(today)]) {
            today.setDate(today.getDate() - 1);
        }

        while (completions[formatDate(today)]) {
            streak++;
            today.setDate(today.getDate() - 1);
        }
        return streak;
    };


    const handleToggleHabit = (id: number) => {
        const dateKey = formatDate(selectedDate);
        setHabits(habits.map(habit => {
            if (habit.id === id) {
                const newCompletions = { ...habit.completions };
                newCompletions[dateKey] = !newCompletions[dateKey];
                const newStreak = calculateStreak(newCompletions);
                return { ...habit, completions: newCompletions, streak: newStreak };
            }
            return habit;
        }));
    };

    const handleDeleteHabit = (id: number) => {
        setHabits(habits.filter(habit => habit.id !== id));
    };
    
    const selectedDateKey = formatDate(selectedDate);

    return (
        <div className="flex h-screen w-full overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col h-full overflow-y-auto">
                <div className="max-w-7xl mx-auto w-full p-4 md:p-8 lg:p-10 flex flex-col gap-8">
                    {/* Header */}
                    <header>
                        <h1 className="text-3xl md:text-4xl font-black text-text-main dark:text-white tracking-tight">Mis Hábitos Diarios</h1>
                        <p className="text-text-muted dark:text-gray-400 mt-1">Construye la consistencia, un día a la vez.</p>
                    </header>
                    
                    {/* Calendar View */}
                    <Calendar
                        viewDate={viewDate}
                        setViewDate={setViewDate}
                        selectedDate={selectedDate}
                        setSelectedDate={setSelectedDate}
                        habits={habits}
                    />

                    {/* Add Forms */}
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Add Habit Form */}
                        <form onSubmit={handleAddHabit} className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm space-y-4">
                            <h2 className="font-bold text-lg text-text-main dark:text-white">Añadir Nuevo Hábito</h2>
                            <div className="flex flex-col sm:flex-row gap-2">
                                <input 
                                    type="text"
                                    value={newHabitText}
                                    onChange={(e) => setNewHabitText(e.target.value)}
                                    placeholder="Ej: Leer 10 páginas"
                                    className="flex-1 bg-neutral-light dark:bg-gray-800 border-none rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary"
                                />
                                <select 
                                    value={selectedScope}
                                    onChange={(e) => setSelectedScope(e.target.value)}
                                    className="bg-neutral-light dark:bg-gray-800 border-none rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary"
                                >
                                    {scopes.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-neutral-dark font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <span className="material-symbols-outlined text-lg">add_circle</span>
                                <span>Añadir Hábito</span>
                            </button>
                        </form>

                        {/* Add Scope Form */}
                        <form onSubmit={handleAddScope} className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm space-y-4">
                            <h2 className="font-bold text-lg text-text-main dark:text-white">Añadir Nuevo Ámbito</h2>
                            <div className="flex gap-2">
                                <input 
                                    type="text"
                                    value={newScopeText}
                                    onChange={(e) => setNewScopeText(e.target.value)}
                                    placeholder="Ej: Finanzas"
                                    className="flex-1 bg-neutral-light dark:bg-gray-800 border-none rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary"
                                />
                                <button type="submit" className="px-6 bg-neutral-light dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-text-main dark:text-white font-bold rounded-lg transition-colors">
                                    Añadir
                                </button>
                            </div>
                        </form>
                    </section>

                    {/* Habits List for Selected Date */}
                    <section className="space-y-8">
                         <h2 className="text-2xl font-bold text-text-main dark:text-white tracking-tight">
                            Avance para: <span className="text-primary">{selectedDate.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </h2>
                        {scopes.map(scope => {
                            const habitsInScope = habits.filter(h => h.scope === scope);
                            if (habitsInScope.length === 0) return null;

                            return (
                                <div key={scope}>
                                    <h3 className="text-xl font-bold text-text-main dark:text-white pb-2 mb-4 border-b-2 border-primary/20">{scope}</h3>
                                    <div className="space-y-3">
                                        {habitsInScope.map(habit => {
                                            const isCompleted = habit.completions[selectedDateKey] || false;
                                            return (
                                                <div key={habit.id} className={`flex items-center justify-between p-4 rounded-lg bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-700 transition-all ${isCompleted ? 'opacity-60' : ''}`}>
                                                    <div className="flex items-center gap-4">
                                                        <button onClick={() => handleToggleHabit(habit.id)} className={`w-7 h-7 rounded-md flex items-center justify-center border-2 transition-colors ${isCompleted ? 'bg-primary border-primary' : 'border-gray-300 dark:border-gray-600 hover:border-primary'}`}>
                                                            {isCompleted && <span className="material-symbols-outlined text-neutral-dark font-bold text-lg">check</span>}
                                                        </button>
                                                        <div>
                                                            <p className={`font-medium text-text-main dark:text-white ${isCompleted ? 'line-through' : ''}`}>{habit.text}</p>
                                                            {habit.streak > 0 && (
                                                                <div className="flex items-center gap-1 text-xs text-orange-500 dark:text-orange-400 font-medium mt-1">
                                                                    <span className="material-symbols-outlined text-sm">local_fire_department</span>
                                                                    <span>Racha de {habit.streak} días</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <button onClick={() => handleDeleteHabit(habit.id)} className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                                                        <span className="material-symbols-outlined">delete</span>
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </section>
                </div>
            </main>
        </div>
    );
};


const Calendar: React.FC<{
    viewDate: Date;
    setViewDate: (date: Date) => void;
    selectedDate: Date;
    setSelectedDate: (date: Date) => void;
    habits: Habit[];
}> = ({ viewDate, setViewDate, selectedDate, setSelectedDate, habits }) => {
    
    const { month, year, daysInMonth, firstDayOfMonth } = useMemo(() => {
        const month = viewDate.getMonth();
        const year = viewDate.getFullYear();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 for Sunday
        return { month, year, daysInMonth, firstDayOfMonth };
    }, [viewDate]);
    
    const weekDays = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

    const changeMonth = (offset: number) => {
        const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1);
        setViewDate(newDate);
    };

    const completionData = useMemo(() => {
        const data: Record<string, { completed: number; total: number }> = {};
        for (let day = 1; day <= daysInMonth; day++) {
            const dateKey = formatDate(new Date(year, month, day));
            const completed = habits.filter(h => h.completions[dateKey]).length;
            data[dateKey] = { completed, total: habits.length };
        }
        return data;
    }, [habits, year, month, daysInMonth]);

    return (
        <section className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><span className="material-symbols-outlined">chevron_left</span></button>
                <h2 className="text-lg font-bold text-text-main dark:text-white">{viewDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' })}</h2>
                <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
                {weekDays.map(day => <div key={day} className="text-xs font-bold text-text-muted">{day}</div>)}
                {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
                {Array.from({ length: daysInMonth }).map((_, day) => {
                    const dayNumber = day + 1;
                    const date = new Date(year, month, dayNumber);
                    const dateKey = formatDate(date);
                    const isToday = formatDate(new Date()) === dateKey;
                    const isSelected = formatDate(selectedDate) === dateKey;

                    const stats = completionData[dateKey];
                    const completionPercent = (stats && stats.total > 0) ? (stats.completed / stats.total) : 0;
                    
                    let bgColor = 'bg-transparent';
                    if (completionPercent > 0) bgColor = 'bg-primary/20';
                    if (completionPercent > 0.4) bgColor = 'bg-primary/40';
                    if (completionPercent > 0.7) bgColor = 'bg-primary/70';
                    if (completionPercent === 1) bgColor = 'bg-primary';

                    return (
                        <button 
                            key={dayNumber} 
                            onClick={() => setSelectedDate(date)}
                            className={`relative w-10 h-10 rounded-full transition-colors flex items-center justify-center
                                ${isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface-light dark:ring-offset-surface-dark' : ''}
                                ${!isSelected ? 'hover:bg-gray-100 dark:hover:bg-gray-700' : ''}
                            `}
                        >
                            <span className={`absolute inset-0 rounded-full opacity-50 ${bgColor}`}></span>
                            <span className={`relative z-10 font-medium ${isToday ? 'text-primary font-bold' : ''} ${completionPercent === 1 ? 'text-neutral-dark' : ''}`}>{dayNumber}</span>
                        </button>
                    );
                })}
            </div>
        </section>
    );
};


export default HabitsPage;
