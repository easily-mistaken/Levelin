import { usePrivy } from '@privy-io/expo';

export const useIsAuthenticated = () => {
    const { isReady, user } = usePrivy();
    
    return {
        data: isReady ? !!user : undefined,
        isLoading: !isReady,
        error: null,
    };
};