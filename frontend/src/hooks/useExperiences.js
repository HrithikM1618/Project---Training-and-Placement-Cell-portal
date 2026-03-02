import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useExperiences = () => {
    return useQuery({
        queryKey: ['experiences'],
        queryFn: async () => {
            const response = await axios.get('/alumni/experiences');
            return response.data;
        },
    });
};

export const useCreateExperience = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (experienceData) => {
            const response = await axios.post('/alumni/experiences', experienceData);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['experiences']);
            toast.success('Experience posted successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to post experience');
        },
    });
};
