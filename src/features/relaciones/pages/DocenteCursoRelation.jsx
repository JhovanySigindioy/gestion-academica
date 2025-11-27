import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { ENDPOINTS } from '@/api/endpoints';
import PageWrapper from '@/components/layout/PageWrapper';
import Button from '@/components/ui/Button';
import Table from '@/components/ui/Table';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';
import { toast } from '@/components/ui/use-toast';

const DocenteCursoRelation = () => {
    const { fetchData } = useApi();
    const [relations, setRelations] = useState([]);
    const [docentes, setDocentes] = useState([]);
    const [cursos, setCursos] = useState([]);
    const [asignaturas, setAsignaturas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        docenteId: '',
        cursoId: '',
        asignaturaId: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [relData, docData, curData, asigData] = await Promise.all([
                fetchData(ENDPOINTS.DOCENTE_CURSOS),
                fetchData(ENDPOINTS.DOCENTES),
                fetchData(ENDPOINTS.CURSOS),
                fetchData(ENDPOINTS.ASIGNATURAS)
            ]);
            setRelations(relData);
            setDocentes(docData);
            setCursos(curData);
            setAsignaturas(asigData);
        } catch (error) {
            toast({ title: "Error", description: "Error al cargar datos", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    const getNames = (rel) => {
        const docente = docentes.find(d => d.id === rel.docenteId);
        const curso = cursos.find(c => c.id === rel.cursoId);
        const asignatura = asignaturas.find(a => a.id === rel.asignaturaId);
        return {
            docenteName: docente ? `${docente.nombre} ${docente.apellido}` : 'Unknown',
            cursoName: curso ? curso.nombre : 'Unknown',
            asignaturaName: asignatura ? asignatura.nombre : 'Unknown'
        };
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await fetchData(ENDPOINTS.DOCENTE_CURSOS, 'POST', {
                docenteId: parseInt(formData.docenteId),
                cursoId: parseInt(formData.cursoId),
                asignaturaId: parseInt(formData.asignaturaId)
            });
            toast({ title: "Éxito", description: "Asignación creada correctamente" });
            setIsModalOpen(false);
            loadData();
            setFormData({ docenteId: '', cursoId: '', asignaturaId: '' });
        } catch (error) {
            toast({ title: "Error", description: "No se pudo crear la asignación", variant: "destructive" });
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar esta asignación?')) {
            try {
                await fetchData(ENDPOINTS.DOCENTE_CURSOS, 'DELETE', null, id);
                toast({ title: "Eliminado", description: "Asignación eliminada correctamente" });
                loadData();
            } catch (error) {
                toast({ title: "Error", description: "No se pudo eliminar", variant: "destructive" });
            }
        }
    };

    return (
        <>
            <Helmet>
                <title>Asignación Docente-Curso - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Asignación Docente-Curso"
                description="Gestiona qué docentes imparten qué asignaturas en cada curso."
                actions={
                    <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Nueva Asignación
                    </Button>
                }
            >
                <Card>
                    {loading ? <LoadingSpinner /> : (
                        <Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.Head>Curso</Table.Head>
                                    <Table.Head>Docente</Table.Head>
                                    <Table.Head>Asignatura</Table.Head>
                                    <Table.Head className="text-right">Acciones</Table.Head>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {relations.map((rel) => {
                                    const { docenteName, cursoName, asignaturaName } = getNames(rel);
                                    return (
                                        <Table.Row key={rel.id}>
                                            <Table.Cell className="font-medium text-white">{cursoName}</Table.Cell>
                                            <Table.Cell>{docenteName}</Table.Cell>
                                            <Table.Cell>{asignaturaName}</Table.Cell>
                                            <Table.Cell className="text-right">
                                                <Button variant="danger" className="p-1.5 h-8 w-8" onClick={() => handleDelete(rel.id)}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </Table.Cell>
                                        </Table.Row>
                                    );
                                })}
                            </Table.Body>
                        </Table>
                    )}
                </Card>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Nueva Asignación Docente"
                >
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Curso</label>
                            <select
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.cursoId}
                                onChange={(e) => setFormData({ ...formData, cursoId: e.target.value })}
                                required
                            >
                                <option value="">Seleccionar Curso...</option>
                                {cursos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Docente</label>
                            <select
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.docenteId}
                                onChange={(e) => setFormData({ ...formData, docenteId: e.target.value })}
                                required
                            >
                                <option value="">Seleccionar Docente...</option>
                                {docentes.map(d => <option key={d.id} value={d.id}>{d.nombre} {d.apellido}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Asignatura</label>
                            <select
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.asignaturaId}
                                onChange={(e) => setFormData({ ...formData, asignaturaId: e.target.value })}
                                required
                            >
                                <option value="">Seleccionar Asignatura...</option>
                                {asignaturas.map(a => <option key={a.id} value={a.id}>{a.nombre}</option>)}
                            </select>
                        </div>
                        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-800">
                            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                            <Button type="submit">Guardar</Button>
                        </div>
                    </form>
                </Modal>
            </PageWrapper>
        </>
    );
};

export default DocenteCursoRelation;