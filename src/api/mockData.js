// export const mockEstudiantes = Array.from({ length: 20 }, (_, i) => ({
//     id: i + 1,
//     nombre: ["Juan", "María", "Carlos", "Ana", "Pedro", "Laura", "Diego", "Sofía", "Miguel", "Lucía"][i % 10],
//     apellido: ["Pérez", "García", "López", "Martínez", "Sánchez", "Fernández", "González", "Rodríguez", "Ramírez", "Torres"][i % 10],
//     email: `estudiante${i + 1}@escuela.com`,
//     fechaNacimiento: "2005-03-15",
//     cursoId: (i % 4) + 1, // Relacionado con mockCursos
//     telefono: `6${Math.floor(Math.random() * 100000000)}`,
//     status: i % 5 === 0 ? "Inactivo" : "Activo"
// }));

// export const mockDocentes = Array.from({ length: 15 }, (_, i) => ({
//     id: i + 1,
//     nombre: ["Roberto", "Elena", "Javier", "Carmen", "Fernando", "Patricia", "Alberto", "Silvia", "Ricardo", "Mónica"][i % 10],
//     apellido: ["Ruiz", "Jiménez", "Moreno", "Muñoz", "Álvarez", "Romero", "Alonso", "Gutiérrez", "Navarro", "Vázquez"][i % 10],
//     email: `docente${i + 1}@escuela.com`,
//     especialidad: ["Matemáticas", "Historia", "Inglés", "Ciencias", "Física", "Química"][i % 6],
//     telefono: `6${Math.floor(Math.random() * 100000000)}`,
//     departamento: ["Ciencias", "Humanidades", "Idiomas"][i % 3],
//     status: "Activo"
// }));

// export const mockCursos = [
//     { id: 1, nombre: "1º ERO A", nivel: "ESO", tutor: "Elena Jiménez", aula: "101" },
//     { id: 2, nombre: "1º ERO B", nivel: "ESO", tutor: "Roberto Ruiz", aula: "102" },
//     { id: 3, nombre: "2º DO A", nivel: "ESO", tutor: "Javier Moreno", aula: "103" },
//     { id: 4, nombre: "2º DO B", nivel: "ESO", tutor: "Carmen Muñoz", aula: "104" },
//     { id: 5, nombre: "3º ERO A", nivel: "ESO", tutor: "Fernando Álvarez", aula: "201" },
//     { id: 6, nombre: "3º ERO B", nivel: "ESO", tutor: "Patricia Romero", aula: "202" },
//     { id: 7, nombre: "4º TO A", nivel: "ESO", tutor: "Alberto Alonso", aula: "203" },
//     { id: 8, nombre: "4º TO B", nivel: "ESO", tutor: "Silvia Gutiérrez", aula: "204" },
//     { id: 9, nombre: "1º Bachillerato Ciencias", nivel: "Bachillerato", tutor: "Ricardo Navarro", aula: "301" },
//     { id: 10, nombre: "1º Bachillerato Humanidades", nivel: "Bachillerato", tutor: "Mónica Vázquez", aula: "302" }
// ];

// export const mockAsignaturas = Array.from({ length: 12 }, (_, i) => ({
//     id: i + 1,
//     nombre: ["Matemáticas", "Historia", "Inglés", "Física", "Química", "Biología", "Literatura", "Filosofía", "Geografía", "Arte"][i % 10],
//     codigo: `ASIG-${100 + i}`,
//     cursoId: (i % 10) + 1, // Relacionado con mockCursos
//     docenteId: (i % 15) + 1,
//     creditos: (i % 3) + 3,
//     horario: i % 2 === 0 ? "Lunes y Miércoles" : "Martes y Jueves"
// }));

// export const mockDocenteCursos = [
//     { id: 1, docenteId: 1, cursoId: 1, asignaturaId: 1 },
//     { id: 2, docenteId: 2, cursoId: 1, asignaturaId: 2 },
//     { id: 3, docenteId: 3, cursoId: 2, asignaturaId: 3 },
//     { id: 4, docenteId: 1, cursoId: 2, asignaturaId: 1 },
//     { id: 5, docenteId: 4, cursoId: 3, asignaturaId: 4 }
// ];

// export const mockCalificaciones = Array.from({ length: 30 }, (_, i) => ({
//     id: i + 1,
//     estudianteId: (i % 20) + 1,
//     asignaturaId: (i % 12) + 1,
//     calificacion: parseFloat((Math.random() * 10).toFixed(1)),
//     periodo: i % 2 === 0 ? "1er Trimestre" : "2do Trimestre",
//     fecha: "2024-12-15",
//     observaciones: ["Excelente trabajo", "Necesita mejorar", "Buen progreso", "Participación activa"][i % 4]
// }));