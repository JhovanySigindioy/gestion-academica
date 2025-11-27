import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '@/features/auth/pages/LoginPage';
import DashboardPage from '@/features/dashboard/pages/DashboardPage';
import EstudiantesList from '@/features/estudiantes/pages/EstudiantesList';
import DocentesList from '@/features/docentes/pages/DocentesList';
import AsignaturasList from '@/features/asignaturas/pages/AsignaturasList';
import CalificacionesList from '@/features/calificaciones/pages/CalificacionesList';
import CursosList from '@/features/cursos/pages/CursosList';
import DocenteCursoRelation from '@/features/relaciones/pages/DocenteCursoRelation';
import EstudianteCursoRelation from '@/features/relaciones/pages/EstudianteCursoRelation';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/estudiantes" element={<EstudiantesList />} />
            <Route path="/docentes" element={<DocentesList />} />
            <Route path="/asignaturas" element={<AsignaturasList />} />
            <Route path="/calificaciones" element={<CalificacionesList />} />
            <Route path="/cursos" element={<CursosList />} />
            <Route path="/relaciones/docentes-cursos" element={<DocenteCursoRelation />} />
            <Route path="/relaciones/estudiantes-cursos" element={<EstudianteCursoRelation />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
};

export default AppRoutes;