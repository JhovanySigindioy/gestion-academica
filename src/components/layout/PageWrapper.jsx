import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <nav className="flex mb-6" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                    <Link to="/dashboard" className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-white">
                        <Home className="w-4 h-4 mr-2" />
                        Home
                    </Link>
                </li>
                {pathnames.map((name, index) => {
                    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isLast = index === pathnames.length - 1;
                    return (
                        <li key={name}>
                            <div className="flex items-center">
                                <ChevronRight className="w-4 h-4 text-gray-500 mx-1" />
                                {isLast ? (
                                    <span className="ml-1 text-sm font-medium text-white md:ml-2 capitalize">{name}</span>
                                ) : (
                                    <Link
                                        to={routeTo}
                                        className="ml-1 text-sm font-medium text-gray-400 hover:text-white md:ml-2 capitalize"
                                    >
                                        {name}
                                    </Link>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

const PageWrapper = ({ children, title, description, actions }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="p-6 max-w-7xl mx-auto"
        >
            <Breadcrumbs />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-2 text-gray-400">{description}</p>
                    )}
                </div>
                {actions && <div className="flex gap-3">{actions}</div>}
            </div>
            {children}
        </motion.div>
    );
};

export default PageWrapper;