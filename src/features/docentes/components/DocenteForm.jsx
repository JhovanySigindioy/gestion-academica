import React, { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const DocenteFormComponent = ({ onSubmit, initialData = {} }) => {
    const [formData, setFormData] = useState({
        nombre: initialData.nombre || '',
        apellido: initialData.apellido || '',
        email: initialData.email || '',
        especialidad: initialData.especialidad || '',
        telefono: initialData.telefono || '',
        departamento: initialData.departamento || ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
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
            <Button type="submit">Guardar</Button>
        </form>
    );
};

export default DocenteFormComponent;