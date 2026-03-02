import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useApplications = () => {
    return useQuery({
        queryKey: ['applications'],
        queryFn: async () => {
            const response = await axios.get('/applications/my-applications');
            return response.data;
        },
    });
};

export const useApplyJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (jobId) => {
            const response = await axios.post(`/applications/apply/${jobId}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['applications']);
            queryClient.invalidateQueries(['jobs']);
            toast.success('Applied successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to apply');
        },
    });
};
