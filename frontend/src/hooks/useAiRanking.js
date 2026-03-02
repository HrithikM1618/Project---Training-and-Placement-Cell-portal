import { useQuery } from '@tanstack/react-query';
import axios from '../lib/axios';

export const useAiRanking = (jobId) => {
    return useQuery({
        queryKey: ['ai-ranking', jobId],
        queryFn: async () => {
            if (!jobId) return [];
            const response = await axios.get(`/ai/ranking/jobs/${jobId}`);
            return response.data;
        },
        enabled: false // Only fetch when manual "Smart Rank" is triggered
    });
};
