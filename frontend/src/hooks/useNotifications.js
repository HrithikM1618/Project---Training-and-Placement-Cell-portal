import { useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';

export const useNotifications = () => {
    const queryClient = useQueryClient();

    const { data: notifications = [], isLoading } = useQuery({
        queryKey: ['notifications'],
        queryFn: async () => {
            const res = await axios.get('/notifications');
            return res.data;
        },
        refetchInterval: 30000, // Poll every 30 seconds fallback
    });

    const { data: unreadData } = useQuery({
        queryKey: ['notifications-count'],
        queryFn: async () => {
            const res = await axios.get('/notifications/unread-count');
            return res.data;
        },
        refetchInterval: 15000,
    });

    const markAllReadMutation = useMutation({
        mutationFn: () => axios.put('/notifications/read-all'),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
            queryClient.invalidateQueries({ queryKey: ['notifications-count'] });
        },
    });

    const refetch = useCallback(() => {
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
        queryClient.invalidateQueries({ queryKey: ['notifications-count'] });
    }, [queryClient]);

    return {
        notifications,
        isLoading,
        unreadCount: unreadData?.count ?? 0,
        markAllRead: markAllReadMutation.mutate,
        refetch,
    };
};
