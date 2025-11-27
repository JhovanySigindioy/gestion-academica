import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, Award, GraduationCap, Book, Network, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/context/SidebarContext';

const Sidebar = () => {
    const location = useLocation();
    const { isSidebarOpen, closeSidebar } = useSidebar();

    // Close sidebar when route changes (mobile)
    useEffect(() => {
        closeSidebar();
    }, [location.pathname]);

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
        <>
            {/* Mobile Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeSidebar}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-[73px] bottom-0 w-64 bg-gray-900 border-r border-gray-800 z-50 transition-transform duration-300 ease-in-out",
                    "md:translate-x-0", // Always visible on desktop
                    isSidebarOpen ? "translate-x-0" : "-translate-x-full" // Toggle on mobile
                )}
            >
                {/* Mobile Close Button */}
                <button
                    onClick={closeSidebar}
                    className="md:hidden absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-800"
                    aria-label="Close menu"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col h-full">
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
                </div>
            </aside>
        </>
    );
};

export default Sidebar;