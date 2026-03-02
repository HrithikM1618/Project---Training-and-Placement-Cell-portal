import { useMutation } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useResumeAts = () => {
    return useMutation({
        mutationFn: async (data) => {
            const response = await axios.post('/ai/resume/optimize', data);
            return response.data;
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to optimize resume');
        },
    });
};
