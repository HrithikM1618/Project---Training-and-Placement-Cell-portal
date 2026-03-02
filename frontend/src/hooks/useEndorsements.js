import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useStudentEndorsements = (studentId) => {
    return useQuery({
        queryKey: ['endorsements', studentId],
        queryFn: async () => {
            if (!studentId) return [];
            const response = await axios.get(`/alumni/endorsements/student/${studentId}`);
            return response.data;
        },
        enabled: !!studentId,
    });
};

export const useEndorseStudent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ studentId, skillName }) => {
            const response = await axios.post(`/alumni/endorsements/${studentId}`, { skillName });
            return response.data;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries(['endorsements', variables.studentId]);
            toast.success('Student endorsed successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to endorse student');
        },
    });
};
