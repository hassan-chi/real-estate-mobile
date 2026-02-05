import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

interface UseRefreshOptions {
    queryKeys: string[][];
    onError?: (error: unknown) => void;
}

export const useRefresh = ({ queryKeys, onError }: UseRefreshOptions) => {
    const queryClient = useQueryClient();
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        try {
            // Invalidate all specified queries
            await Promise.all(
                queryKeys.map((queryKey) =>
                    queryClient.invalidateQueries({ queryKey })
                )
            );
            // Refetch all specified queries
            await Promise.all(
                queryKeys.map((queryKey) =>
                    queryClient.refetchQueries({ queryKey })
                )
            );
        } catch (error) {
            console.error('Error refreshing:', error);
            onError?.(error);
        } finally {
            setRefreshing(false);
        }
    }, [queryClient, queryKeys, onError]);

    return { refreshing, onRefresh };
};
