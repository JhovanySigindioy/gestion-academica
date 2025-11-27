import { useContext } from 'react';
import { ApiContext } from '@/context/ApiContext';

export const useApi = () => {
    const context = useContext(ApiContext);
    if (!context) {
        throw new Error('useApi debe ser usado dentro de ApiProvider');
    }
    return context;
};