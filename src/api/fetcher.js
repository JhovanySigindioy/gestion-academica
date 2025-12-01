import axios from 'axios';

// Configuración de la URL base del backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// Crear instancia de axios con configuración por defecto
const apiAxios = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 segundos
});

// Interceptor para manejar errores globalmente
apiAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Error en la petición:', error);

    if (error.response) {
      // El servidor respondió con un código de error
      throw new Error(error.response.data.error || error.response.data.message || 'Error en el servidor');
    } else if (error.request) {
      // La petición se hizo pero no hubo respuesta
      throw new Error('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
    } else {
      // Algo pasó al configurar la petición
      throw new Error(error.message || 'Error desconocido');
    }
  }
);

// =====================================================
// ESTUDIANTES
// =====================================================
export const fetchEstudiantes = async () => {
  const response = await apiAxios.get('/api/estudiantes');
  return response.data;
};

export const createEstudiante = async (data) => {
  const response = await apiAxios.post('/api/estudiantes', data);
  return response.data;
};

export const updateEstudiante = async (id, data) => {
  const response = await apiAxios.put(`/api/estudiantes/${id}`, data);
  return response.data;
};

export const deleteEstudiante = async (id) => {
  const response = await apiAxios.delete(`/api/estudiantes/${id}`);
  return response.data;
};

export const assignStudentToCourse = async (estudianteId, cursoId) => {
  const response = await apiAxios.put(`/api/relaciones/estudiante-curso/${estudianteId}`, { cursoId });
  return response.data;
};

// =====================================================
// DOCENTES
// =====================================================
export const fetchDocentes = async () => {
  const response = await apiAxios.get('/api/docentes');
  return response.data;
};

export const createDocente = async (data) => {
  const response = await apiAxios.post('/api/docentes', data);
  return response.data;
};

export const updateDocente = async (id, data) => {
  const response = await apiAxios.put(`/api/docentes/${id}`, data);
  return response.data;
};

export const deleteDocente = async (id) => {
  const response = await apiAxios.delete(`/api/docentes/${id}`);
  return response.data;
};

// =====================================================
// ASIGNATURAS
// =====================================================
export const fetchAsignaturas = async () => {
  const response = await apiAxios.get('/api/asignaturas');
  return response.data;
};

export const createAsignatura = async (data) => {
  const response = await apiAxios.post('/api/asignaturas', data);
  return response.data;
};

export const updateAsignatura = async (id, data) => {
  const response = await apiAxios.put(`/api/asignaturas/${id}`, data);
  return response.data;
};

export const deleteAsignatura = async (id) => {
  const response = await apiAxios.delete(`/api/asignaturas/${id}`);
  return response.data;
};

// =====================================================
// CALIFICACIONES
// =====================================================
export const fetchCalificaciones = async () => {
  const response = await apiAxios.get('/api/calificaciones');
  return response.data;
};

export const createCalificacion = async (data) => {
  const response = await apiAxios.post('/api/calificaciones', data);
  return response.data;
};

export const updateCalificacion = async (id, data) => {
  const response = await apiAxios.put(`/api/calificaciones/${id}`, data);
  return response.data;
};

export const deleteCalificacion = async (id) => {
  const response = await apiAxios.delete(`/api/calificaciones/${id}`);
  return response.data;
};

// =====================================================
// CURSOS
// =====================================================
export const fetchCursos = async () => {
  const response = await apiAxios.get('/api/cursos');
  return response.data;
};

export const createCurso = async (data) => {
  const response = await apiAxios.post('/api/cursos', data);
  return response.data;
};

export const updateCurso = async (id, data) => {
  const response = await apiAxios.put(`/api/cursos/${id}`, data);
  return response.data;
};

export const deleteCurso = async (id) => {
  const response = await apiAxios.delete(`/api/cursos/${id}`);
  return response.data;
};

// =====================================================
// RELACIONES DOCENTE-CURSO
// =====================================================
export const fetchDocenteCursos = async () => {
  const response = await apiAxios.get('/api/relaciones/docente-curso');
  return response.data;
};

export const assignTeacherToCourse = async (data) => {
  const response = await apiAxios.post('/api/relaciones/docente-curso', data);
  return response.data;
};

export const removeTeacherFromCourse = async (id) => {
  const response = await apiAxios.delete(`/api/relaciones/docente-curso/${id}`);
  return response.data;
};