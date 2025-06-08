import { useQuery } from '@tanstack/react-query';
import { isAuthenticated } from './api';

export const useIsAuthenticated = () => {
    return useQuery({
        queryKey: ['isAuthenticated'],
        queryFn: isAuthenticated,
    });
};