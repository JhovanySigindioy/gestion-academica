import React, { useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Pencil, Trash2, Users } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { ENDPOINTS } from '@/api/endpoints';
import PageWrapper from '@/components/layout/PageWrapper';
import Button from '@/components/ui/Button';
import Table from '@/components/ui/Table';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import SearchBar from '@/components/ui/SearchBar';
import Pagination from '@/components/ui/Pagination';

import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import CursoForm from '../components/CursoForm';
import { toast } from '@/components/ui/use-toast';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const CursosList = () => {
    const { state, fetchData } = useApi();
    const [cursos, setCursos] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCurso, setSelectedCurso] = useState(null);
    const itemsPerPage = 7;

    useEffect(() => {
        loadCursos();
    }, []);

    const loadCursos = async () => {
        try {
            const data = await fetchData(ENDPOINTS.CURSOS);
            setCursos(data);
        } catch (error) {
            toast({
                title: "Error",
                description: "Error al cargar cursos",
                variant: "destructive"
            });
        }
    };

    const filteredCursos = useMemo(() => {
        return cursos.filter(c =>
            c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.tutor.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [cursos, searchTerm]);

    const totalPages = Math.ceil(filteredCursos.length / itemsPerPage);
    const paginatedCursos = filteredCursos.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleCreate = () => {
        setSelectedCurso(null);
        setIsModalOpen(true);
    };

    const handleEdit = (curso) => {
        setSelectedCurso(curso);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este curso?')) {
            try {
                await fetchData(ENDPOINTS.CURSOS, 'DELETE', null, id);
                toast({ title: "Eliminado", description: "Curso eliminado correctamente", variant: "success" });
                loadCursos();
            } catch (error) {
                toast({ title: "Error", description: "No se pudo eliminar", variant: "destructive" });
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (selectedCurso) {
                await fetchData(ENDPOINTS.CURSOS, 'PUT', formData, selectedCurso.id);
                toast({ title: "Actualizado", description: "Curso actualizado correctamente" });
            } else {
                await fetchData(ENDPOINTS.CURSOS, 'POST', formData);
                toast({ title: "Creado", description: "Curso creado correctamente" });
            }
            setIsModalOpen(false);
            loadCursos();
        } catch (error) {
            toast({ title: "Error", description: "Operación fallida", variant: "destructive" });
        }
    };

    return (
        <>
            <Helmet>
                <title>Cursos - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Cursos"
                description="Gestión de grupos y niveles académicos."
                actions={
                    <Button onClick={handleCreate} className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Nuevo Curso
                    </Button>
                }
            >
                <Card className="mb-6">
                    <div className="flex justify-between items-center mb-6">
                        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar curso o tutor..." />
                    </div>

                    {state.loading ? (
                        <LoadingSpinner />
                    ) : paginatedCursos.length === 0 ? (
                        <EmptyState title="No hay cursos" />
                    ) : (
                        <>
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.Head>Curso</Table.Head>
                                        <Table.Head>Nivel</Table.Head>
                                        <Table.Head>Tutor</Table.Head>
                                        <Table.Head>Aula</Table.Head>
                                        <Table.Head className="text-right">Acciones</Table.Head>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {paginatedCursos.map((curso) => (
                                        <Table.Row key={curso.id}>
                                            <Table.Cell className="font-medium text-white">{curso.nombre}</Table.Cell>
                                            <Table.Cell><Badge variant="info">{curso.nivel}</Badge></Table.Cell>
                                            <Table.Cell className="text-gray-300">{curso.tutor}</Table.Cell>
                                            <Table.Cell className="text-gray-300">{curso.aula}</Table.Cell>
                                            <Table.Cell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="secondary" className="p-1.5 h-8 w-8" onClick={() => handleEdit(curso)}>
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button variant="danger" className="p-1.5 h-8 w-8" onClick={() => handleDelete(curso.id)}>
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </Table.Cell>
                                        </Table.Row>
                                    ))}
                                </Table.Body>
                            </Table>
                            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                        </>
                    )}
                </Card>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title={selectedCurso ? "Editar Curso" : "Nuevo Curso"}
                >
                    <CursoForm
                        initialData={selectedCurso}
                        onSubmit={handleFormSubmit}
                        onCancel={() => setIsModalOpen(false)}
                    />
                </Modal>
            </PageWrapper>
        </>
    );
};

export default CursosList;