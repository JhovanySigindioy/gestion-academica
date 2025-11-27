import React, { useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Pencil, Trash2, Search, MoreVertical } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { ENDPOINTS } from '@/api/endpoints';
import PageWrapper from '@/components/layout/PageWrapper';
import Button from '@/components/ui/Button';
import Table from '@/components/ui/Table';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import SearchBar from '@/components/ui/SearchBar';
import Pagination from '@/components/ui/Pagination';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import EstudianteForm from './EstudianteForm';
import { toast } from '@/components/ui/use-toast';

const EstudiantesList = () => {
    const { state, fetchData } = useApi();
    const [estudiantes, setEstudiantes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEstudiante, setSelectedEstudiante] = useState(null);
    const itemsPerPage = 7;

    useEffect(() => {
        loadEstudiantes();
    }, []);

    const loadEstudiantes = async () => {
        try {
            const data = await fetchData(ENDPOINTS.ESTUDIANTES);
            setEstudiantes(data);
        } catch (error) {
            toast({
                title: "Error",
                description: "Error al cargar estudiantes",
                variant: "destructive"
            });
        }
    };

    const filteredEstudiantes = useMemo(() => {
        return estudiantes.filter(est =>
            est.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            est.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
            est.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [estudiantes, searchTerm]);

    const totalPages = Math.ceil(filteredEstudiantes.length / itemsPerPage);
    const paginatedEstudiantes = filteredEstudiantes.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleCreate = () => {
        setSelectedEstudiante(null);
        setIsModalOpen(true);
    };

    const handleEdit = (estudiante) => {
        setSelectedEstudiante(estudiante);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este registro?')) {
            try {
                await fetchData(ENDPOINTS.ESTUDIANTES, 'DELETE', null, id);
                toast({ title: "Eliminado", description: "Estudiante eliminado correctamente", variant: "success" });
                loadEstudiantes();
            } catch (error) {
                toast({ title: "Error", description: "No se pudo eliminar", variant: "destructive" });
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (selectedEstudiante) {
                await fetchData(ENDPOINTS.ESTUDIANTES, 'PUT', formData, selectedEstudiante.id);
                toast({ title: "Actualizado", description: "Estudiante actualizado correctamente" });
            } else {
                await fetchData(ENDPOINTS.ESTUDIANTES, 'POST', formData);
                toast({ title: "Creado", description: "Estudiante creado correctamente" });
            }
            setIsModalOpen(false);
            loadEstudiantes();
        } catch (error) {
            toast({ title: "Error", description: "Operación fallida", variant: "destructive" });
        }
    };

    return (
        <>
            <Helmet>
                <title>Estudiantes - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Estudiantes"
                description="Gestiona la información de los alumnos matriculados."
                actions={
                    <Button onClick={handleCreate} className="flex items-center gap-2 shadow-lg shadow-blue-900/20">
                        <Plus className="w-4 h-4" />
                        Nuevo Estudiante
                    </Button>
                }
            >
                <Card className="mb-6">
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
                        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar por nombre o email..." />
                        <div className="flex gap-2">
                            <select className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500">
                                <option>Todos los cursos</option>
                                <option>3º ESO</option>
                                <option>4º ESO</option>
                            </select>
                        </div>
                    </div>

                    {state.loading ? (
                        <LoadingSpinner />
                    ) : paginatedEstudiantes.length === 0 ? (
                        <EmptyState title="No hay estudiantes" description="Intenta cambiar los filtros o agrega uno nuevo." />
                    ) : (
                        <>
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.Head>Estudiante</Table.Head>
                                        <Table.Head>Contacto</Table.Head>
                                        <Table.Head>Curso</Table.Head>
                                        <Table.Head>Estado</Table.Head>
                                        <Table.Head className="text-right">Acciones</Table.Head>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {paginatedEstudiantes.map((est) => (
                                        <Table.Row key={est.id}>
                                            <Table.Cell>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold">
                                                        {est.nombre.charAt(0)}{est.apellido.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-white">{est.nombre} {est.apellido}</div>
                                                        <div className="text-xs text-gray-500">ID: #{est.id}</div>
                                                    </div>
                                                </div>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <div className="text-sm text-gray-300">{est.email}</div>
                                                <div className="text-xs text-gray-500">{est.telefono}</div>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <Badge variant="info">{est.curso}</Badge>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <Badge variant={est.status === 'Activo' ? 'success' : 'default'}>
                                                    {est.status || 'Activo'}
                                                </Badge>
                                            </Table.Cell>
                                            <Table.Cell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="secondary" className="p-1.5 h-8 w-8" onClick={() => handleEdit(est)}>
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button variant="danger" className="p-1.5 h-8 w-8" onClick={() => handleDelete(est.id)}>
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </Table.Cell>
                                        </Table.Row>
                                    ))}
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
                    title={selectedEstudiante ? "Editar Estudiante" : "Nuevo Estudiante"}
                >
                    <EstudianteForm
                        initialData={selectedEstudiante}
                        onSubmit={handleFormSubmit}
                        onCancel={() => setIsModalOpen(false)}
                    />
                </Modal>
            </PageWrapper>
        </>
    );
};

export default EstudiantesList;