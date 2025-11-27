import React, { useState, useEffect } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const CursoForm = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        nivel: '',
        tutor: '',
        aula: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const validate = () => {
        const newErrors = {};
        if (!formData.nombre) newErrors.nombre = 'El nombre es requerido';
        if (!formData.nivel) newErrors.nivel = 'El nivel es requerido';
        if (!formData.tutor) newErrors.tutor = 'El tutor es requerido';
        if (!formData.aula) newErrors.aula = 'El aula es requerida';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Nombre del Curso"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    error={errors.nombre}
                    placeholder="Ej: 1º ESO A"
                />
                <div>
                    <label className="block text-sm font-medium text-gray-200 mb-1">Nivel</label>
                    <select
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.nivel}
                        onChange={(e) => setFormData({ ...formData, nivel: e.target.value })}
                    >
                        <option value="">Seleccionar...</option>
                        <option value="Primaria">Primaria</option>
                        <option value="ESO">ESO</option>
                        <option value="Bachillerato">Bachillerato</option>
                    </select>
                    {errors.nivel && <p className="mt-1 text-sm text-red-500">{errors.nivel}</p>}
                </div>
            </div>

            <Input
                label="Tutor"
                value={formData.tutor}
                onChange={(e) => setFormData({ ...formData, tutor: e.target.value })}
                error={errors.tutor}
                placeholder="Nombre del tutor asignado"
            />

            <Input
                label="Aula"
                value={formData.aula}
                onChange={(e) => setFormData({ ...formData, aula: e.target.value })}
                error={errors.aula}
                placeholder="Ej: 101"
            />

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-800">
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancelar
                </Button>
                <Button type="submit">
                    {initialData ? 'Actualizar' : 'Guardar'}
                </Button>
            </div>
        </form>
    );
};

export default CursoForm;