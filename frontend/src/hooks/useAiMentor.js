import { useMutation } from '@tanstack/react-query';
import axios from '../lib/axios';

export const useAiMentor = () => {
    return useMutation({
        mutationFn: async (message) => {
            const response = await axios.post('/ai/mentor', { message });
            return response.data;
        }
    });
};
