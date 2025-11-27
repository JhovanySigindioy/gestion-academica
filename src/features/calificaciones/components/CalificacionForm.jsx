import React, { useState, useEffect } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const CalificacionForm = ({ initialData, onSubmit, onCancel, estudiantes, asignaturas }) => {
  const [formData, setFormData] = useState({
    estudianteId: '',
    asignaturaId: '',
    calificacion: '',
    periodo: '',
    fecha: new Date().toISOString().split('T')[0],
    observaciones: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        fecha: initialData.fecha || new Date().toISOString().split('T')[0]
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.estudianteId) newErrors.estudianteId = 'El estudiante es requerido';
    if (!formData.asignaturaId) newErrors.asignaturaId = 'La asignatura es requerida';
    if (formData.calificacion === '' || formData.calificacion === null) {
      newErrors.calificacion = 'La calificación es requerida';
    } else {
      const grade = parseFloat(formData.calificacion);
      if (isNaN(grade) || grade < 0 || grade > 100) {
        newErrors.calificacion = 'La calificación debe estar entre 0 y 100';
      }
    }
    if (!formData.periodo) newErrors.periodo = 'El periodo es requerido';
    if (!formData.fecha) newErrors.fecha = 'La fecha es requerida';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        estudianteId: parseInt(formData.estudianteId),
        asignaturaId: parseInt(formData.asignaturaId),
        calificacion: parseFloat(formData.calificacion)
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">
            Estudiante <span className="text-red-500">*</span>
          </label>
          <select
            className={`w-full px-4 py-2 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.estudianteId ? 'border-red-500' : 'border-gray-700'}`}
            value={formData.estudianteId}
            onChange={(e) => setFormData({ ...formData, estudianteId: e.target.value })}
          >
            <option value="">Seleccionar...</option>
            {estudiantes.map(est => (
              <option key={est.id} value={est.id}>{est.nombre} {est.apellido}</option>
            ))}
          </select>
          {errors.estudianteId && <p className="mt-1 text-xs text-red-500">{errors.estudianteId}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-1">
            Asignatura <span className="text-red-500">*</span>
          </label>
          <select
            className={`w-full px-4 py-2 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.asignaturaId ? 'border-red-500' : 'border-gray-700'}`}
            value={formData.asignaturaId}
            onChange={(e) => setFormData({ ...formData, asignaturaId: e.target.value })}
          >
            <option value="">Seleccionar...</option>
            {asignaturas.map(asig => (
              <option key={asig.id} value={asig.id}>{asig.nombre}</option>
            ))}
          </select>
          {errors.asignaturaId && <p className="mt-1 text-xs text-red-500">{errors.asignaturaId}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Calificación (0-100)"
          type="number"
          step="0.01"
          value={formData.calificacion}
          onChange={(e) => setFormData({ ...formData, calificacion: e.target.value })}
          error={errors.calificacion}
          placeholder="Ej: 8.5"
          required
        />

        <Input
          label="Periodo"
          value={formData.periodo}
          onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
          error={errors.periodo}
          placeholder="Ej: 1er Trimestre"
          required
        />

        <Input
          label="Fecha"
          type="date"
          value={formData.fecha}
          onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
          error={errors.fecha}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">Observaciones</label>
        <textarea
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
          value={formData.observaciones}
          onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
          placeholder="Comentarios adicionales sobre el rendimiento..."
        />
      </div>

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

export default CalificacionForm;