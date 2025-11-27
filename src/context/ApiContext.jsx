import React, { createContext, useReducer } from 'react';
import { apiClient } from '@/api/apiClient';

const initialState = {
    loading: false,
    error: null,
    data: null
};

const apiReducer = (state, action) => {
    switch (action.type) {
        case 'FETCH_START':
            return { ...state, loading: true, error: null };
        case 'FETCH_SUCCESS':
            return { ...state, loading: false, data: action.payload, error: null };
        case 'FETCH_ERROR':
            return { ...state, loading: false, error: action.payload };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
    const [state, dispatch] = useReducer(apiReducer, initialState);

    const fetchData = async (endpoint, method = 'GET', data = null, id = null) => {
        dispatch({ type: 'FETCH_START' });
        try {
            let result;
            switch (method) {
                case 'GET':
                    result = await apiClient.get(endpoint);
                    break;
                case 'POST':
                    result = await apiClient.post(endpoint, data);
                    break;
                case 'PUT':
                    result = await apiClient.put(endpoint, id, data);
                    break;
                case 'DELETE':
                    result = await apiClient.delete(endpoint, id);
                    break;
                default:
                    throw new Error(`Método no soportado: ${method}`);
            }
            dispatch({ type: 'FETCH_SUCCESS', payload: result });
            return result;
        } catch (error) {
            dispatch({ type: 'FETCH_ERROR', payload: error.message });
            throw error;
        }
    };

    return (
        <ApiContext.Provider value={{ state, fetchData, dispatch }}>
            {children}
        </ApiContext.Provider>
    );
};