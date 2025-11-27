import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, Award, GraduationCap, Book, Network } from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/cursos', label: 'Cursos', icon: Book },
        { path: '/estudiantes', label: 'Estudiantes', icon: Users },
        { path: '/docentes', label: 'Docentes', icon: GraduationCap },
        { path: '/asignaturas', label: 'Asignaturas', icon: BookOpen },
        { path: '/calificaciones', label: 'Calificaciones', icon: Award },
        { title: 'Relaciones' },
        { path: '/relaciones/docentes-cursos', label: 'Docente-Curso', icon: Network },
        { path: '/relaciones/estudiantes-cursos', label: 'Matriculación', icon: Users }
    ];

    return (
        <aside className="hidden md:flex w-64 flex-col fixed left-0 top-[73px] bottom-0 bg-gray-900 border-r border-gray-800">
            <div className="flex-1 overflow-y-auto py-6 px-4">
                <nav className="space-y-1">
                    {menuItems.map((item, index) => {
                        if (item.title) {
                            return (
                                <div key={index} className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    {item.title}
                                </div>
                            );
                        }

                        const Icon = item.icon;
                        const isActive = location.pathname.startsWith(item.path);

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden',
                                    isActive
                                        ? 'bg-blue-600/10 text-blue-400 font-medium'
                                        : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r-full" />
                                )}
                                <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-blue-400" : "text-gray-400 group-hover:text-gray-200")} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>
            <div className="p-4 border-t border-gray-800">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 border border-gray-700">
                    <h4 className="text-sm font-semibold text-white mb-1">¿Necesitas ayuda?</h4>
                    <p className="text-xs text-gray-400 mb-3">Contacta con soporte técnico</p>
                    <button className="w-full py-1.5 text-xs font-medium bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors">
                        Soporte
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;