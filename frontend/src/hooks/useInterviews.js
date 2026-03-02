import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';

export const useInterviews = () => {
    const queryClient = useQueryClient();

    const { data: interviews = [], isLoading } = useQuery({
        queryKey: ['my-interviews'],
        queryFn: async () => {
            const res = await axios.get('/interviews/my');
            return res.data;
        },
    });

    const { data: companyInterviews = [] } = useQuery({
        queryKey: ['company-interviews'],
        queryFn: async () => {
            const res = await axios.get('/interviews/company');
            return res.data;
        },
    });

    const scheduleMutation = useMutation({
        mutationFn: (data) => axios.post('/interviews', data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['company-interviews'] });
        },
    });

    const cancelMutation = useMutation({
        mutationFn: (id) => axios.put(`/interviews/${id}/cancel`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['my-interviews'] });
            queryClient.invalidateQueries({ queryKey: ['company-interviews'] });
        },
    });

    return {
        interviews,
        companyInterviews,
        isLoading,
        scheduleInterview: scheduleMutation.mutateAsync,
        cancelInterview: cancelMutation.mutate,
        isScheduling: scheduleMutation.isPending,
    };
};
