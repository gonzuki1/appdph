import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', icon: 'dashboard', text: 'Panel Principal' },
  { to: '/career', icon: 'work', text: 'Carrera' },
  { to: '#', icon: 'trending_up', text: 'Actividad' },
  { to: '/habits', icon: 'check_circle', text: 'Hábitos' }, // Actualizar el enlace
];

const Sidebar: React.FC = () => {
  const activeLinkStyle = {
    backgroundColor: '#f0f4f2',
    color: '#111813'
  };

  const activeLinkStyleDark = {
    backgroundColor: '#1f3526',
    color: '#ffffff'
  };

  return (
    <aside className="w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark hidden md:flex flex-col h-full">
      <div className="p-6 flex flex-col gap-6 h-full">
        {/* User Profile */}
        <div className="flex items-center gap-3 pb-6 border-b border-gray-100 dark:border-gray-700">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-sm ring-2 ring-primary/20" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCG3Pp7fGl1tn5SXNHeBf0FHvATmLKBk_d_wriyfl58cGc_Jj9Afne7D0npiFYeKz9N-RE_RS1UZ3anucyHE2qAH38IkixztZu7DucZXgi-1f6JXPLZWeL-c-Hvc5C5D-9NIVQcvCVE6BS46fFO9u7ByAl7ul7Z4yt8wpzDwA3zM3nasE12QA1nwu_cMKAjHZ7Fnr2jv-ThQfNrN1jACTgM3WAApc_WtQeLeXRpseCvNQS3DMKpzlBh0OTrAIj7rGIwP06ueqWr9uY")'}}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-text-main dark:text-white text-base font-bold leading-tight">Juan Pérez</h1>
            <p className="text-text-muted text-xs font-medium">Vendedor Senior</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <NavLink 
              key={item.text}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg group transition-all text-text-muted hover:bg-gray-50 dark:hover:bg-gray-800 ${
                  isActive ? 'sidebar-active' : ''
                }`
              }
            >
              <span className="material-symbols-outlined group-hover:text-primary transition-colors">{item.icon}</span>
              <p className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-white">{item.text}</p>
            </NavLink>
          ))}
        </nav>

        {/* Settings at bottom */}
        <div className="mt-auto">
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-text-muted transition-all group">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">settings</span>
            <p className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-white">Configuración</p>
          </a>
        </div>
      </div>
       <style>{`
        .sidebar-active {
            background-color: #f0f4f2;
            color: #111813;
        }
        .dark .sidebar-active {
            background-color: #1f3526;
            color: #ffffff;
        }
        .sidebar-active .material-symbols-outlined {
            color: #13ec5b;
        }
       `}</style>
    </aside>
  );
};

export default Sidebar;
