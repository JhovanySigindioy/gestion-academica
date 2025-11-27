import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Users, GraduationCap, BookOpen, Award, TrendingUp, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import PageWrapper from '@/components/layout/PageWrapper';
import Card from '@/components/ui/Card';
import { useApi } from '@/hooks/useApi';
import { ENDPOINTS } from '@/api/endpoints';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <Card className="relative overflow-hidden group hover:border-gray-600 transition-colors">
        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity`}>
            <Icon className="w-24 h-24" />
        </div>
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-gray-400">{title}</p>
                <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-400`}>
                <Icon className="w-6 h-6" />
            </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
            <span className="text-green-400 flex items-center font-medium">
                <TrendingUp className="w-4 h-4 mr-1" />
                {trend}
            </span>
            <span className="text-gray-500 ml-2">vs mes anterior</span>
        </div>
    </Card>
);

const DashboardPage = () => {
    const { fetchData } = useApi();
    const [stats, setStats] = useState({
        estudiantes: 0,
        docentes: 0,
        asignaturas: 0,
        calificaciones: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [est, doc, asig, cal] = await Promise.all([
                    fetchData(ENDPOINTS.ESTUDIANTES),
                    fetchData(ENDPOINTS.DOCENTES),
                    fetchData(ENDPOINTS.ASIGNATURAS),
                    fetchData(ENDPOINTS.CALIFICACIONES)
                ]);
                setStats({
                    estudiantes: est.length,
                    docentes: doc.length,
                    asignaturas: asig.length,
                    calificaciones: cal.length
                });
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        loadStats();
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <>
            <Helmet>
                <title>Dashboard - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Dashboard"
                description="Bienvenido al panel de administración escolar."
            >
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                >
                    <motion.div variants={item}>
                        <StatCard
                            title="Total Estudiantes"
                            value={stats.estudiantes}
                            icon={Users}
                            trend="+12%"
                            color="blue"
                        />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatCard
                            title="Total Docentes"
                            value={stats.docentes}
                            icon={GraduationCap}
                            trend="+5%"
                            color="purple"
                        />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatCard
                            title="Asignaturas Activas"
                            value={stats.asignaturas}
                            icon={BookOpen}
                            trend="+2%"
                            color="green"
                        />
                    </motion.div>
                    <motion.div variants={item}>
                        <StatCard
                            title="Calificaciones"
                            value={stats.calificaciones}
                            icon={Award}
                            trend="+8%"
                            color="yellow"
                        />
                    </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white">Actividad Reciente</h3>
                            <button className="text-sm text-blue-400 hover:text-blue-300">Ver todo</button>
                        </div>
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-700/50 hover:bg-gray-800 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                                            <Users className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-white">Nuevo estudiante registrado</p>
                                            <p className="text-xs text-gray-400">Hace 2 horas</p>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-gray-500" />
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-lg font-bold text-white mb-6">Resumen Académico</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-400">Aprobados</span>
                                    <span className="text-white font-medium">85%</span>
                                </div>
                                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 w-[85%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-400">Asistencia Promedio</span>
                                    <span className="text-white font-medium">92%</span>
                                </div>
                                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[92%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-400">Satisfacción Docente</span>
                                    <span className="text-white font-medium">78%</span>
                                </div>
                                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                    <div className="h-full bg-purple-500 w-[78%]" />
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </PageWrapper>
        </>
    );
};

export default DashboardPage;