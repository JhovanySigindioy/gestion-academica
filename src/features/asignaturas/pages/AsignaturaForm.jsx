import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { ENDPOINTS } from '@/api/endpoints';
import PageWrapper from '@/components/layout/PageWrapper';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { toast } from '@/components/ui/use-toast';

const AsignaturaForm = () => {
    const navigate = useNavigate();
    const { fetchData } = useApi();
    const [docentes, setDocentes] = useState([]);
    const [formData, setFormData] = useState({
        nombre: '',
        codigo: '',
        curso: '',
        docenteId: '',
        creditos: '',
        horario: ''
    });

    useEffect(() => {
        loadDocentes();
    }, []);

    const loadDocentes = async () => {
        try {
            const data = await fetchData(ENDPOINTS.DOCENTES);
            setDocentes(data);
        } catch (error) {
            console.error('Error loading docentes');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await fetchData(ENDPOINTS.ASIGNATURAS, 'POST', {
                ...formData,
                docenteId: parseInt(formData.docenteId),
                creditos: parseInt(formData.creditos)
            });
            toast({
                title: "Éxito",
                description: "Asignatura creada correctamente"
            });
            navigate('/asignaturas');
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo crear la asignatura",
                variant: "destructive"
            });
        }
    };

    return (
        <>
            <Helmet>
                <title>Nueva Asignatura - Sistema Escolar</title>
                <meta name="description" content="Crear nueva asignatura en el sistema escolar" />
            </Helmet>
            <PageWrapper title="Nueva Asignatura">
                <div className="mb-4">
                    <Button variant="secondary" onClick={() => navigate('/asignaturas')} className="flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Volver
                    </Button>
                </div>
                <Card className="max-w-2xl">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Nombre"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Código"
                                name="codigo"
                                value={formData.codigo}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Curso"
                                name="curso"
                                value={formData.curso}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Créditos"
                                name="creditos"
                                type="number"
                                value={formData.creditos}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-200 mb-1">
                                Docente
                            </label>
                            <select
                                name="docenteId"
                                value={formData.docenteId}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                <option value="">Seleccionar docente</option>
                                {docentes.map((docente) => (
                                    <option key={docente.id} value={docente.id}>
                                        {docente.nombre} {docente.apellido}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <Input
                            label="Horario"
                            name="horario"
                            value={formData.horario}
                            onChange={handleChange}
                            required
                        />
                        <div className="flex gap-2">
                            <Button type="submit">Guardar</Button>
                            <Button type="button" variant="secondary" onClick={() => navigate('/asignaturas')}>
                                Cancelar
                            </Button>
                        </div>
                    </form>
                </Card>
            </PageWrapper>
        </>
    );
};

export default AsignaturaForm;