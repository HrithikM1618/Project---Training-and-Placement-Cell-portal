import { useQuery } from '@tanstack/react-query';
import axios from '../lib/axios';

export const useAtsScore = (jobId) => {
    return useQuery({
        queryKey: ['ats-score', jobId],
        queryFn: async () => {
            if (!jobId) return null;
            const response = await axios.get(`/jobs/${jobId}/ats-score`);
            return response.data;
        },
        enabled: false, // Don't run automatically, wait for user click
    });
};
