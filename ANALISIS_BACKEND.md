# Análisis del Backend y Base de Datos

Basado en el análisis de la carpeta `src/api` del frontend, se requiere un backend en Laravel con la siguiente estructura.

## Endpoints Requeridos

El frontend espera los siguientes endpoints (definidos en `endpoints.js`):

*   `GET /api/estudiantes`
*   `GET /api/docentes`
*   `GET /api/asignaturas`
*   `GET /api/calificaciones`
*   `GET /api/cursos`
*   `GET /api/relaciones/docente-curso`
*   `GET /api/relaciones/estudiante-curso`
*   `POST /api/auth/login`

Además de los métodos `POST`, `PUT`, `DELETE` para las entidades principales.

## Estructura de Base de Datos Propuesta

Se propone la siguiente estructura de tablas para MySQL/MariaDB:

### 1. Tabla `users` (Autenticación)
Para el login (`/api/auth/login`).
*   `id` (PK)
*   `name`
*   `email` (Unique)
*   `password`
*   `role` (admin, docente, estudiante) - *Opcional, para control de acceso*
*   `timestamps`

### 2. Tabla `courses` (Cursos)
*   `id` (PK)
*   `name` (ej: "1º ERO A")
*   `level` (ej: "ESO")
*   `tutor` (String o FK a teachers) - *En mockData es string "Elena Jiménez"*
*   `classroom` (ej: "101")
*   `timestamps`

### 3. Tabla `students` (Estudiantes)
*   `id` (PK)
*   `first_name`
*   `last_name`
*   `email`
*   `birth_date` (Date)
*   `phone`
*   `status` (ej: "Activo", "Inactivo")
*   `course_id` (FK -> courses.id)
*   `timestamps`

### 4. Tabla `teachers` (Docentes)
*   `id` (PK)
*   `first_name`
*   `last_name`
*   `email`
*   `specialty`
*   `phone`
*   `department`
*   `status`
*   `timestamps`

### 5. Tabla `subjects` (Asignaturas)
*   `id` (PK)
*   `name`
*   `code`
*   `credits`
*   `schedule` (ej: "Lunes y Miércoles")
*   `course_id` (FK -> courses.id)
*   `teacher_id` (FK -> teachers.id)
*   `timestamps`

### 6. Tabla `grades` (Calificaciones)
*   `id` (PK)
*   `grade` (Decimal)
*   `period` (ej: "1er Trimestre")
*   `date` (Date)
*   `observations` (Text)
*   `student_id` (FK -> students.id)
*   `subject_id` (FK -> subjects.id)
*   `timestamps`

## Pasos para la Creación del Backend

1.  Crear proyecto Laravel.
2.  Configurar `.env` con la base de datos.
3.  Crear Migraciones y Modelos para las tablas mencionadas.
4.  Crear Controladores (`StudentController`, `TeacherController`, etc.).
5.  Definir Rutas en `routes/api.php`.
6.  Implementar lógica de los controladores (CRUD).
7.  Configurar CORS para permitir peticiones desde el frontend.
