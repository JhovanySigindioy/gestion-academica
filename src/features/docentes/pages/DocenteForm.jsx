import React, { useState } from 'react';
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

const DocenteForm = () => {
    const navigate = useNavigate();
    const { fetchData } = useApi();
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        email: '',
        especialidad: '',
        telefono: '',
        departamento: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await fetchData(ENDPOINTS.DOCENTES, 'POST', formData);
            toast({
                title: "Éxito",
                description: "Docente creado correctamente"
            });
            navigate('/docentes');
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudo crear el docente",
                variant: "destructive"
            });
        }
    };

    return (
        <>
            <Helmet>
                <title>Nuevo Docente - Sistema Escolar</title>
                <meta name="description" content="Crear nuevo docente en el sistema escolar" />
            </Helmet>
            <PageWrapper title="Nuevo Docente">
                <div className="mb-4">
                    <Button variant="secondary" onClick={() => navigate('/docentes')} className="flex items-center gap-2">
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
                                label="Apellido"
                                name="apellido"
                                value={formData.apellido}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <Input
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Especialidad"
                                name="especialidad"
                                value={formData.especialidad}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Departamento"
                                name="departamento"
                                value={formData.departamento}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <Input
                            label="Teléfono"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            required
                        />
                        <div className="flex gap-2">
                            <Button type="submit">Guardar</Button>
                            <Button type="button" variant="secondary" onClick={() => navigate('/docentes')}>
                                Cancelar
                            </Button>
                        </div>
                    </form>
                </Card>
            </PageWrapper>
        </>
    );
};

export default DocenteForm;