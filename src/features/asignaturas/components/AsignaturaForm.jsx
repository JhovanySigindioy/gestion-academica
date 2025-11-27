import React, { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const AsignaturaFormComponent = ({ onSubmit, initialData = {}, docentes = [] }) => {
  const [formData, setFormData] = useState({
    nombre: initialData.nombre || '',
    codigo: initialData.codigo || '',
    curso: initialData.curso || '',
    docenteId: initialData.docenteId || '',
    creditos: initialData.creditos || '',
    horario: initialData.horario || ''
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
      <Button type="submit">Guardar</Button>
    </form>
  );
};

export default AsignaturaFormComponent;