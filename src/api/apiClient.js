import * as fetcher from './fetcher';

class ApiClient {
  async get(endpoint) {
    switch (endpoint) {
      case '/api/estudiantes':
        return await fetcher.fetchEstudiantes();
      case '/api/docentes':
        return await fetcher.fetchDocentes();
      case '/api/asignaturas':
        return await fetcher.fetchAsignaturas();
      case '/api/calificaciones':
        return await fetcher.fetchCalificaciones();
      case '/api/cursos':
        return await fetcher.fetchCursos();
      case '/api/relaciones/docente-curso':
        return await fetcher.fetchDocenteCursos();
      default:
        throw new Error(`Endpoint no soportado: ${endpoint}`);
    }
  }

  async post(endpoint, data) {
    switch (endpoint) {
      case '/api/estudiantes':
        return await fetcher.createEstudiante(data);
      case '/api/docentes':
        return await fetcher.createDocente(data);
      case '/api/asignaturas':
        return await fetcher.createAsignatura(data);
      case '/api/calificaciones':
        return await fetcher.createCalificacion(data);
      case '/api/cursos':
        return await fetcher.createCurso(data);
      case '/api/relaciones/docente-curso':
        return await fetcher.assignTeacherToCourse(data);
      default:
        throw new Error(`Endpoint no soportado: ${endpoint}`);
    }
  }

  async put(endpoint, id, data) {
    const baseEndpoint = endpoint.split('/')[2];
    if (endpoint === '/api/relaciones/estudiante-curso') {
      // Special case: id is studentId, data contains cursoId
      return await fetcher.assignStudentToCourse(id, data.cursoId);
    }

    switch (baseEndpoint) {
      case 'estudiantes':
        return await fetcher.updateEstudiante(id, data);
      case 'docentes':
        return await fetcher.updateDocente(id, data);
      case 'asignaturas':
        return await fetcher.updateAsignatura(id, data);
      case 'calificaciones':
        return await fetcher.updateCalificacion(id, data);
      case 'cursos':
        return await fetcher.updateCurso(id, data);
      default:
        throw new Error(`Endpoint no soportado: ${endpoint}`);
    }
  }

  async delete(endpoint, id) {
    const baseEndpoint = endpoint.split('/')[2];
    if (endpoint === '/api/relaciones/docente-curso') {
       return await fetcher.removeTeacherFromCourse(id);
    }
    
    switch (baseEndpoint) {
      case 'estudiantes':
        return await fetcher.deleteEstudiante(id);
      case 'docentes':
        return await fetcher.deleteDocente(id);
      case 'asignaturas':
        return await fetcher.deleteAsignatura(id);
      case 'calificaciones':
        return await fetcher.deleteCalificacion(id);
      case 'cursos':
        return await fetcher.deleteCurso(id);
      default:
        throw new Error(`Endpoint no soportado: ${endpoint}`);
    }
  }
}

export const apiClient = new ApiClient();