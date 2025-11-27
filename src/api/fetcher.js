import {
  mockEstudiantes,
  mockDocentes,
  mockAsignaturas,
  mockCalificaciones,
  mockCursos,
  mockDocenteCursos
} from './mockData';

const delay = (ms = 600) => new Promise(resolve => setTimeout(resolve, ms));

let estudiantes = [...mockEstudiantes];
let docentes = [...mockDocentes];
let asignaturas = [...mockAsignaturas];
let calificaciones = [...mockCalificaciones];
let cursos = [...mockCursos];
let docenteCursos = [...mockDocenteCursos];

// Estudiantes
export const fetchEstudiantes = async () => {
  await delay();
  return [...estudiantes];
};

export const createEstudiante = async (data) => {
  await delay();
  const newEstudiante = {
    ...data,
    id: Math.max(...estudiantes.map(e => e.id), 0) + 1
  };
  estudiantes.push(newEstudiante);
  return newEstudiante;
};

export const updateEstudiante = async (id, data) => {
  await delay();
  const index = estudiantes.findIndex(e => e.id === parseInt(id));
  if (index !== -1) {
    estudiantes[index] = { ...estudiantes[index], ...data };
    return estudiantes[index];
  }
  throw new Error('Estudiante no encontrado');
};

export const deleteEstudiante = async (id) => {
  await delay();
  const index = estudiantes.findIndex(e => e.id === parseInt(id));
  if (index !== -1) {
    estudiantes.splice(index, 1);
    return { success: true };
  }
  throw new Error('Estudiante no encontrado');
};

// Docentes
export const fetchDocentes = async () => {
  await delay();
  return [...docentes];
};

export const createDocente = async (data) => {
  await delay();
  const newDocente = {
    ...data,
    id: Math.max(...docentes.map(d => d.id), 0) + 1
  };
  docentes.push(newDocente);
  return newDocente;
};

export const updateDocente = async (id, data) => {
  await delay();
  const index = docentes.findIndex(d => d.id === parseInt(id));
  if (index !== -1) {
    docentes[index] = { ...docentes[index], ...data };
    return docentes[index];
  }
  throw new Error('Docente no encontrado');
};

export const deleteDocente = async (id) => {
  await delay();
  const index = docentes.findIndex(d => d.id === parseInt(id));
  if (index !== -1) {
    docentes.splice(index, 1);
    return { success: true };
  }
  throw new Error('Docente no encontrado');
};

// Asignaturas
export const fetchAsignaturas = async () => {
  await delay();
  return [...asignaturas];
};

export const createAsignatura = async (data) => {
  await delay();
  const newAsignatura = {
    ...data,
    id: Math.max(...asignaturas.map(a => a.id), 0) + 1
  };
  asignaturas.push(newAsignatura);
  return newAsignatura;
};

export const updateAsignatura = async (id, data) => {
  await delay();
  const index = asignaturas.findIndex(a => a.id === parseInt(id));
  if (index !== -1) {
    asignaturas[index] = { ...asignaturas[index], ...data };
    return asignaturas[index];
  }
  throw new Error('Asignatura no encontrada');
};

export const deleteAsignatura = async (id) => {
  await delay();
  const index = asignaturas.findIndex(a => a.id === parseInt(id));
  if (index !== -1) {
    asignaturas.splice(index, 1);
    return { success: true };
  }
  throw new Error('Asignatura no encontrada');
};

// Calificaciones
export const fetchCalificaciones = async () => {
  await delay();
  return [...calificaciones];
};

export const createCalificacion = async (data) => {
  await delay();
  const newCalificacion = {
    ...data,
    id: Math.max(...calificaciones.map(c => c.id), 0) + 1
  };
  calificaciones.push(newCalificacion);
  return newCalificacion;
};

export const updateCalificacion = async (id, data) => {
  await delay();
  const index = calificaciones.findIndex(c => c.id === parseInt(id));
  if (index !== -1) {
    calificaciones[index] = { ...calificaciones[index], ...data };
    return calificaciones[index];
  }
  throw new Error('Calificación no encontrada');
};

export const deleteCalificacion = async (id) => {
  await delay();
  const index = calificaciones.findIndex(c => c.id === parseInt(id));
  if (index !== -1) {
    calificaciones.splice(index, 1);
    return { success: true };
  }
  throw new Error('Calificación no encontrada');
};

// Cursos
export const fetchCursos = async () => {
  await delay();
  return [...cursos];
};

export const createCurso = async (data) => {
  await delay();
  const newCurso = {
    ...data,
    id: Math.max(...cursos.map(c => c.id), 0) + 1
  };
  cursos.push(newCurso);
  return newCurso;
};

export const updateCurso = async (id, data) => {
  await delay();
  const index = cursos.findIndex(c => c.id === parseInt(id));
  if (index !== -1) {
    cursos[index] = { ...cursos[index], ...data };
    return cursos[index];
  }
  throw new Error('Curso no encontrado');
};

export const deleteCurso = async (id) => {
  await delay();
  const index = cursos.findIndex(c => c.id === parseInt(id));
  if (index !== -1) {
    cursos.splice(index, 1);
    return { success: true };
  }
  throw new Error('Curso no encontrado');
};

// Relaciones Docente-Curso
export const fetchDocenteCursos = async () => {
  await delay();
  return [...docenteCursos];
};

export const assignTeacherToCourse = async (data) => {
  await delay();
  const newRelation = {
    ...data,
    id: Math.max(...docenteCursos.map(r => r.id), 0) + 1
  };
  docenteCursos.push(newRelation);
  return newRelation;
};

export const removeTeacherFromCourse = async (id) => {
  await delay();
  const index = docenteCursos.findIndex(r => r.id === parseInt(id));
  if (index !== -1) {
    docenteCursos.splice(index, 1);
    return { success: true };
  }
  throw new Error('Relación no encontrada');
};

// Asignar estudiante a curso (actualizar estudiante)
export const assignStudentToCourse = async (estudianteId, cursoId) => {
  await delay();
  const index = estudiantes.findIndex(e => e.id === parseInt(estudianteId));
  if (index !== -1) {
    estudiantes[index] = { ...estudiantes[index], cursoId: parseInt(cursoId) };
    return estudiantes[index];
  }
  throw new Error('Estudiante no encontrado');
};