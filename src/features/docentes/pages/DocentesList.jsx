import React, { useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Pencil, Trash2 } from 'lucide-react';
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
import DocenteFormComponent from '../components/DocenteForm'; // Reusing existing form component logic
import { toast } from '@/components/ui/use-toast';

const DocentesList = () => {
    const { state, fetchData } = useApi();
    const [docentes, setDocentes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDocente, setSelectedDocente] = useState(null);
    const itemsPerPage = 7;

    useEffect(() => {
        loadDocentes();
    }, []);

    const loadDocentes = async () => {
        try {
            const data = await fetchData(ENDPOINTS.DOCENTES);
            setDocentes(data);
        } catch (error) {
            toast({ title: "Error", description: "Error al cargar docentes", variant: "destructive" });
        }
    };

    const filteredDocentes = useMemo(() => {
        return docentes.filter(d =>
            d.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.especialidad.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [docentes, searchTerm]);

    const totalPages = Math.ceil(filteredDocentes.length / itemsPerPage);
    const paginatedDocentes = filteredDocentes.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleCreate = () => {
        setSelectedDocente(null);
        setIsModalOpen(true);
    };

    const handleEdit = (docente) => {
        setSelectedDocente(docente);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este docente?')) {
            try {
                await fetchData(ENDPOINTS.DOCENTES, 'DELETE', null, id);
                toast({ title: "Eliminado", description: "Docente eliminado correctamente" });
                loadDocentes();
            } catch (error) {
                toast({ title: "Error", description: "No se pudo eliminar", variant: "destructive" });
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (selectedDocente) {
                await fetchData(ENDPOINTS.DOCENTES, 'PUT', formData, selectedDocente.id);
                toast({ title: "Actualizado", description: "Docente actualizado correctamente" });
            } else {
                await fetchData(ENDPOINTS.DOCENTES, 'POST', formData);
                toast({ title: "Creado", description: "Docente creado correctamente" });
            }
            setIsModalOpen(false);
            loadDocentes();
        } catch (error) {
            toast({ title: "Error", description: "Operación fallida", variant: "destructive" });
        }
    };

    return (
        <>
            <Helmet>
                <title>Docentes - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Docentes"
                description="Gestiona el equipo docente del centro."
                actions={
                    <Button onClick={handleCreate} className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Nuevo Docente
                    </Button>
                }
            >
                <Card className="mb-6">
                    <div className="flex justify-between items-center mb-6">
                        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar docente..." />
                    </div>

                    {state.loading ? (
                        <LoadingSpinner />
                    ) : paginatedDocentes.length === 0 ? (
                        <EmptyState title="No hay docentes" />
                    ) : (
                        <>
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.Head>Docente</Table.Head>
                                        <Table.Head>Especialidad</Table.Head>
                                        <Table.Head>Departamento</Table.Head>
                                        <Table.Head>Contacto</Table.Head>
                                        <Table.Head className="text-right">Acciones</Table.Head>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {paginatedDocentes.map((docente) => (
                                        <Table.Row key={docente.id}>
                                            <Table.Cell>
                                                <div className="font-medium text-white">{docente.nombre} {docente.apellido}</div>
                                            </Table.Cell>
                                            <Table.Cell><Badge variant="info">{docente.especialidad}</Badge></Table.Cell>
                                            <Table.Cell>{docente.departamento}</Table.Cell>
                                            <Table.Cell className="text-sm text-gray-400">{docente.email}</Table.Cell>
                                            <Table.Cell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="secondary" className="p-1.5 h-8 w-8" onClick={() => handleEdit(docente)}>
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button variant="danger" className="p-1.5 h-8 w-8" onClick={() => handleDelete(docente.id)}>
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
                    title={selectedDocente ? "Editar Docente" : "Nuevo Docente"}
                >
                    {/* Wrapping the component to pass onCancel */}
                    <div className="space-y-4">
                        <DocenteFormComponent
                            initialData={selectedDocente || {}}
                            onSubmit={handleFormSubmit}
                        />
                        <div className="flex justify-end pt-4 border-t border-gray-800">
                            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                        </div>
                    </div>
                </Modal>
            </PageWrapper>
        </>
    );
};

export default DocentesList;