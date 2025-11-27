import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * This page is deprecated in favor of modal-based navigation.
 * Redirecting to the main list page.
 */
const CalificacionFormPage = () => {
    return <Navigate to="/calificaciones" replace />;
};

export default CalificacionFormPage;