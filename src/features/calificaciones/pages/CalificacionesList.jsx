import React, { useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Pencil, Trash2, Search, Calculator, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApi } from '@/hooks/useApi';
import { ENDPOINTS } from '@/api/endpoints';
import PageWrapper from '@/components/layout/PageWrapper';
import Button from '@/components/ui/Button';
import Table from '@/components/ui/Table';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Pagination from '@/components/ui/Pagination';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import CalificacionForm from '../components/CalificacionForm';
import { toast } from '@/components/ui/use-toast';

const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
    <Card className="relative overflow-hidden">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-gray-400">{title}</p>
                <h3 className="text-2xl font-bold text-white mt-2">{value}</h3>
                {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
            </div>
            <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-400`}>
                <Icon className="w-6 h-6" />
            </div>
        </div>
    </Card>
);

const CalificacionesList = () => {
    const { state, fetchData } = useApi();

    // Data State
    const [calificaciones, setCalificaciones] = useState([]);
    const [estudiantes, setEstudiantes] = useState([]);
    const [asignaturas, setAsignaturas] = useState([]);
    const [docentes, setDocentes] = useState([]);

    // UI State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCalificacion, setSelectedCalificacion] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 7;

    // Filter State
    const [searchTerm, setSearchTerm] = useState('');
    const [subjectFilter, setSubjectFilter] = useState('');
    const [gradeRange, setGradeRange] = useState({ min: 0, max: 100 });
    const [dateFilter, setDateFilter] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [calData, estData, asigData, docData] = await Promise.all([
                fetchData(ENDPOINTS.CALIFICACIONES),
                fetchData(ENDPOINTS.ESTUDIANTES),
                fetchData(ENDPOINTS.ASIGNATURAS),
                fetchData(ENDPOINTS.DOCENTES)
            ]);
            setCalificaciones(calData);
            setEstudiantes(estData);
            setAsignaturas(asigData);
            setDocentes(docData);
        } catch (error) {
            toast({ title: "Error", description: "Error al cargar los datos", variant: "destructive" });
        }
    };

    // Helper functions to resolve names
    const getEstudiante = (id) => estudiantes.find(e => e.id === id) || {};
    const getAsignatura = (id) => asignaturas.find(a => a.id === id) || {};
    const getDocente = (docenteId) => docentes.find(d => d.id === docenteId) || {};

    // Filtering Logic
    const filteredData = useMemo(() => {
        return calificaciones.filter(cal => {
            const estudiante = getEstudiante(cal.estudianteId);
            const asignatura = getAsignatura(cal.asignaturaId);
            const docente = getDocente(asignatura.docenteId);

            const matchesSearch =
                (estudiante.nombre && estudiante.nombre.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (estudiante.apellido && estudiante.apellido.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (docente.nombre && docente.nombre.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (docente.apellido && docente.apellido.toLowerCase().includes(searchTerm.toLowerCase()));

            const matchesSubject = subjectFilter ? cal.asignaturaId.toString() === subjectFilter : true;
            const matchesGrade = cal.calificacion >= gradeRange.min && cal.calificacion <= gradeRange.max;
            const matchesDate = dateFilter ? cal.fecha === dateFilter : true;

            return matchesSearch && matchesSubject && matchesGrade && matchesDate;
        });
    }, [calificaciones, estudiantes, asignaturas, docentes, searchTerm, subjectFilter, gradeRange, dateFilter]);

    // Statistics Calculation
    const stats = useMemo(() => {
        if (!calificaciones.length) return { total: 0, avg: 0, max: 0, min: 0 };

        const total = calificaciones.length;
        const sum = calificaciones.reduce((acc, curr) => acc + curr.calificacion, 0);
        const avg = (sum / total).toFixed(1);
        const max = Math.max(...calificaciones.map(c => c.calificacion));
        const min = Math.min(...calificaciones.map(c => c.calificacion));

        return { total, avg, max, min };
    }, [calificaciones]);

    // Pagination Logic
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    // Handlers
    const handleCreate = () => {
        setSelectedCalificacion(null);
        setIsModalOpen(true);
    };

    const handleEdit = (calificacion) => {
        setSelectedCalificacion(calificacion);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar permanentemente esta calificación?')) {
            try {
                await fetchData(ENDPOINTS.CALIFICACIONES, 'DELETE', null, id);
                toast({ title: "Eliminado", description: "La calificación ha sido eliminada", variant: "success" });
                loadData();
            } catch (error) {
                toast({ title: "Error", description: "No se pudo eliminar el registro", variant: "destructive" });
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (selectedCalificacion) {
                await fetchData(ENDPOINTS.CALIFICACIONES, 'PUT', formData, selectedCalificacion.id);
                toast({ title: "Actualizado", description: "Calificación actualizada correctamente" });
            } else {
                await fetchData(ENDPOINTS.CALIFICACIONES, 'POST', formData);
                toast({ title: "Creado", description: "Calificación registrada correctamente" });
            }
            setIsModalOpen(false);
            loadData();
        } catch (error) {
            toast({ title: "Error", description: "Operación fallida", variant: "destructive" });
        }
    };

    const getGradeColor = (grade) => {
        if (grade >= 90) return 'bg-green-500/20 text-green-400 border-green-500/30'; // A
        if (grade >= 70) return 'bg-blue-500/20 text-blue-400 border-blue-500/30';   // B
        if (grade >= 50) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'; // C
        return 'bg-red-500/20 text-red-400 border-red-500/30'; // F
    };

    // Animation Variants
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } }
    };
    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <>
            <Helmet>
                <title>Gestión de Calificaciones - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Calificaciones"
                description="Control y seguimiento del rendimiento académico."
                actions={
                    <Button onClick={handleCreate} className="flex items-center gap-2 shadow-lg shadow-blue-900/20">
                        <Plus className="w-4 h-4" />
                        Nueva Calificación
                    </Button>
                }
            >
                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <StatCard
                        title="Promedio General"
                        value={stats.avg}
                        icon={Calculator}
                        color="blue"
                        subtext="Puntaje medio global"
                    />
                    <StatCard
                        title="Nota Más Alta"
                        value={stats.max}
                        icon={TrendingUp}
                        color="green"
                        subtext="Mejor rendimiento"
                    />
                    <StatCard
                        title="Nota Más Baja"
                        value={stats.min}
                        icon={TrendingDown}
                        color="red"
                        subtext="Necesita atención"
                    />
                    <StatCard
                        title="Total Evaluaciones"
                        value={stats.total}
                        icon={AlertCircle}
                        color="purple"
                        subtext="Registros activos"
                    />
                </div>

                <Card className="mb-6 border-gray-800">
                    {/* Advanced Search Bar */}
                    <div className="flex flex-col gap-4 mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            <div className="md:col-span-4 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Buscar estudiante o docente..."
                                    className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>

                            <div className="md:col-span-3">
                                <select
                                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    value={subjectFilter}
                                    onChange={(e) => setSubjectFilter(e.target.value)}
                                >
                                    <option value="">Todas las asignaturas</option>
                                    {asignaturas.map(a => (
                                        <option key={a.id} value={a.id}>{a.nombre}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-3 flex items-center gap-2">
                                <input
                                    type="number"
                                    placeholder="Min"
                                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    value={gradeRange.min}
                                    onChange={(e) => setGradeRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                                    min="0" max="100"
                                />
                                <span className="text-gray-400">-</span>
                                <input
                                    type="number"
                                    placeholder="Max"
                                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    value={gradeRange.max}
                                    onChange={(e) => setGradeRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                                    min="0" max="100"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <input
                                    type="date"
                                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    value={dateFilter}
                                    onChange={(e) => setDateFilter(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {state.loading ? (
                        <LoadingSpinner />
                    ) : paginatedData.length === 0 ? (
                        <EmptyState
                            title="No se encontraron calificaciones"
                            description="Intenta ajustar los filtros de búsqueda."
                        />
                    ) : (
                        <>
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.Head>Estudiante</Table.Head>
                                        <Table.Head>Asignatura / Docente</Table.Head>
                                        <Table.Head>Calificación</Table.Head>
                                        <Table.Head>Detalles</Table.Head>
                                        <Table.Head className="text-right">Acciones</Table.Head>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    <motion.tr variants={container} initial="hidden" animate="show" className="hidden" />
                                    {paginatedData.map((cal) => {
                                        const est = getEstudiante(cal.estudianteId);
                                        const asig = getAsignatura(cal.asignaturaId);
                                        const doc = getDocente(asig.docenteId);

                                        return (
                                            <motion.tr
                                                key={cal.id}
                                                variants={item}
                                                initial="hidden"
                                                animate="show"
                                                className="border-b border-gray-700/50 hover:bg-gray-800/50 transition-colors"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-blue-900/30 flex items-center justify-center text-xs font-bold text-blue-400 border border-blue-500/20">
                                                            {est.nombre?.charAt(0)}{est.apellido?.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-white">{est.nombre} {est.apellido}</div>
                                                            <div className="text-xs text-gray-500">{est.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm text-white font-medium">{asig.nombre}</div>
                                                    <div className="text-xs text-gray-500 flex items-center gap-1">
                                                        Docente: {doc.nombre} {doc.apellido}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-sm font-bold border ${getGradeColor(cal.calificacion)}`}>
                                                        {cal.calificacion}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm text-gray-300">{cal.periodo}</div>
                                                    <div className="text-xs text-gray-500">{cal.fecha}</div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button variant="secondary" className="p-1.5 h-8 w-8 hover:text-blue-400" onClick={() => handleEdit(cal)}>
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button variant="danger" className="p-1.5 h-8 w-8 hover:bg-red-500/20 hover:text-red-400" onClick={() => handleDelete(cal.id)}>
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        );
                                    })}
                                </Table.Body>
                            </Table>
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </>
                    )}
                </Card>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title={selectedCalificacion ? "Editar Calificación" : "Nueva Calificación"}
                >
                    <CalificacionForm
                        initialData={selectedCalificacion}
                        estudiantes={estudiantes}
                        asignaturas={asignaturas}
                        onSubmit={handleFormSubmit}
                        onCancel={() => setIsModalOpen(false)}
                    />
                </Modal>
            </PageWrapper>
        </>
    );
};

export default CalificacionesList;