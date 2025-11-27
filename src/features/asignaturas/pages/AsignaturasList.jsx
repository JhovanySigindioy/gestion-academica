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
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import EmptyState from '@/components/ui/EmptyState';
import { toast } from '@/components/ui/use-toast';
import Modal from '@/components/ui/Modal';
import SearchBar from '@/components/ui/SearchBar';
import Pagination from '@/components/ui/Pagination';
import AsignaturaFormComponent from '../components/AsignaturaForm';

const AsignaturasList = () => {
    const { state, fetchData } = useApi();
    const [asignaturas, setAsignaturas] = useState([]);
    const [docentes, setDocentes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedAsignatura, setSelectedAsignatura] = useState(null);
    const itemsPerPage = 7;

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [asigData, docData] = await Promise.all([
                fetchData(ENDPOINTS.ASIGNATURAS),
                fetchData(ENDPOINTS.DOCENTES)
            ]);
            setAsignaturas(asigData);
            setDocentes(docData);
        } catch (error) {
            toast({ title: "Error", description: "Error al cargar datos", variant: "destructive" });
        }
    };

    const filteredAsignaturas = useMemo(() => {
        return asignaturas.filter(a =>
            a.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.codigo.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [asignaturas, searchTerm]);

    const totalPages = Math.ceil(filteredAsignaturas.length / itemsPerPage);
    const paginatedAsignaturas = filteredAsignaturas.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleCreate = () => {
        setSelectedAsignatura(null);
        setIsModalOpen(true);
    };

    const handleEdit = (asignatura) => {
        setSelectedAsignatura(asignatura);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar esta asignatura?')) {
            try {
                await fetchData(ENDPOINTS.ASIGNATURAS, 'DELETE', null, id);
                toast({ title: "Eliminado", description: "Asignatura eliminada correctamente" });
                loadData();
            } catch (error) {
                toast({ title: "Error", description: "No se pudo eliminar", variant: "destructive" });
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            const dataToSend = {
                ...formData,
                docenteId: parseInt(formData.docenteId),
                creditos: parseInt(formData.creditos)
            };

            if (selectedAsignatura) {
                await fetchData(ENDPOINTS.ASIGNATURAS, 'PUT', dataToSend, selectedAsignatura.id);
                toast({ title: "Actualizado", description: "Asignatura actualizada correctamente" });
            } else {
                await fetchData(ENDPOINTS.ASIGNATURAS, 'POST', dataToSend);
                toast({ title: "Creado", description: "Asignatura creada correctamente" });
            }
            setIsModalOpen(false);
            loadData();
        } catch (error) {
            toast({ title: "Error", description: "Operación fallida", variant: "destructive" });
        }
    };

    return (
        <>
            <Helmet>
                <title>Asignaturas - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Asignaturas"
                description="Catálogo de asignaturas y cursos."
                actions={
                    <Button onClick={handleCreate} className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Nueva Asignatura
                    </Button>
                }
            >
                <Card>
                    <div className="flex justify-between items-center mb-6">
                        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar asignatura..." />
                    </div>
                    {state.loading ? <LoadingSpinner /> : paginatedAsignaturas.length === 0 ? <EmptyState title="No hay asignaturas" /> : (
                        <>
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.Head>Código</Table.Head>
                                        <Table.Head>Nombre</Table.Head>
                                        <Table.Head>Créditos</Table.Head>
                                        <Table.Head>Horario</Table.Head>
                                        <Table.Head className="text-right">Acciones</Table.Head>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {paginatedAsignaturas.map((asig) => (
                                        <Table.Row key={asig.id}>
                                            <Table.Cell className="font-mono text-xs text-gray-400">{asig.codigo}</Table.Cell>
                                            <Table.Cell className="font-medium text-white">{asig.nombre}</Table.Cell>
                                            <Table.Cell><Badge variant="warning">{asig.creditos} CR</Badge></Table.Cell>
                                            <Table.Cell className="text-sm text-gray-300">{asig.horario}</Table.Cell>
                                            <Table.Cell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="secondary" className="p-1.5 h-8 w-8" onClick={() => handleEdit(asig)}>
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button variant="danger" className="p-1.5 h-8 w-8" onClick={() => handleDelete(asig.id)}>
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
                    title={selectedAsignatura ? "Editar Asignatura" : "Nueva Asignatura"}
                >
                    <div className="space-y-4">
                        <AsignaturaFormComponent
                            initialData={selectedAsignatura || {}}
                            docentes={docentes}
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

export default AsignaturasList;