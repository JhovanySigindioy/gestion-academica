import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import LoginForm from '@/features/auth/components/LoginForm';

const LoginPage = () => {
    return (
        <>
            <Helmet>
                <title>Login - Sistema Escolar</title>
                <meta name="description" content="Inicia sesión en el sistema de gestión escolar" />
            </Helmet>
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="min-h-screen flex items-center justify-center p-4"
            >
                <LoginForm />
            </motion.div>
        </>
    );
};

export default LoginPage;