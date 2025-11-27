import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { UserPlus, RefreshCw } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { ENDPOINTS } from '@/api/endpoints';
import PageWrapper from '@/components/layout/PageWrapper';
import Button from '@/components/ui/Button';
import Table from '@/components/ui/Table';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/ui/Modal';
import { toast } from '@/components/ui/use-toast';
import Badge from '@/components/ui/Badge';

const EstudianteCursoRelation = () => {
    const { fetchData } = useApi();
    const [estudiantes, setEstudiantes] = useState([]);
    const [cursos, setCursos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        estudianteId: '',
        cursoId: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [estData, curData] = await Promise.all([
                fetchData(ENDPOINTS.ESTUDIANTES),
                fetchData(ENDPOINTS.CURSOS)
            ]);
            setEstudiantes(estData);
            setCursos(curData);
        } catch (error) {
            toast({ title: "Error", description: "Error al cargar datos", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    const getCursoName = (cursoId) => {
        const curso = cursos.find(c => c.id === cursoId);
        return curso ? curso.nombre : 'Sin Asignar';
    };

    const handleAssign = async (e) => {
        e.preventDefault();
        try {
            await fetchData(ENDPOINTS.ESTUDIANTE_CURSO, 'PUT', { cursoId: parseInt(formData.cursoId) }, parseInt(formData.estudianteId));
            toast({ title: "Éxito", description: "Estudiante asignado correctamente" });
            setIsModalOpen(false);
            loadData();
            setFormData({ estudianteId: '', cursoId: '' });
        } catch (error) {
            toast({ title: "Error", description: "No se pudo asignar el estudiante", variant: "destructive" });
        }
    };

    return (
        <>
            <Helmet>
                <title>Matriculación Estudiantes - Sistema Escolar</title>
            </Helmet>
            <PageWrapper
                title="Matriculación"
                description="Asigna estudiantes a sus respectivos cursos."
                actions={
                    <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
                        <UserPlus className="w-4 h-4" />
                        Matricular Estudiante
                    </Button>
                }
            >
                <Card>
                    {loading ? <LoadingSpinner /> : (
                        <Table>
                            <Table.Header>
                                <Table.Row>
                                    <Table.Head>Estudiante</Table.Head>
                                    <Table.Head>Email</Table.Head>
                                    <Table.Head>Curso Actual</Table.Head>
                                    <Table.Head className="text-right">Estado</Table.Head>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {estudiantes.map((est) => (
                                    <Table.Row key={est.id}>
                                        <Table.Cell className="font-medium text-white">{est.nombre} {est.apellido}</Table.Cell>
                                        <Table.Cell className="text-gray-400">{est.email}</Table.Cell>
                                        <Table.Cell>
                                            {est.cursoId ? (
                                                <Badge variant="info">{getCursoName(est.cursoId)}</Badge>
                                            ) : (
                                                <Badge variant="warning">Sin Asignar</Badge>
                                            )}
                                        </Table.Cell>
                                        <Table.Cell className="text-right">
                                            <Badge variant={est.status === 'Activo' ? 'success' : 'danger'}>{est.status}</Badge>
                                        </Table.Cell>
                                    </Table.Row>
                                ))}
                            </Table.Body>
                        </Table>
                    )}
                </Card>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Matricular Estudiante"
                >
                    <form onSubmit={handleAssign} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Estudiante</label>
                            <select
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={formData.estudianteId}
                                onChange={(e) => setFormData({ ...formData, estudianteId: e.target.value })}
                                required
                            >
                                <option value="">Seleccionar Estudiante...</option>
                                {estudiantes.map(e => <option key={e.id} value={e.id}>{e.nombre} {e.apellido}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">Curso Destino</label>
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

export default EstudianteCursoRelation;