import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useRecommendedMentors = () => {
    return useQuery({
        queryKey: ['recommended-mentors'],
        queryFn: async () => {
            const response = await axios.get('/mentorship/recommendations');
            return response.data;
        },
    });
};

export const useRequestMentorship = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ alumniId, message }) => {
            const response = await axios.post(`/alumni/mentorship-requests/${alumniId}`, { message });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['student-mentorship-requests']);
            toast.success('Mentorship request sent!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to send request');
        },
    });
};

export const useStudentMentorshipRequests = () => {
    return useQuery({
        queryKey: ['student-mentorship-requests'],
        queryFn: async () => {
            const response = await axios.get('/alumni/mentorship-requests/me/student');
            return response.data;
        },
    });
};

export const useAlumniMentorshipRequests = () => {
    return useQuery({
        queryKey: ['alumni-mentorship-requests'],
        queryFn: async () => {
            const response = await axios.get('/alumni/mentorship-requests/me/alumni');
            return response.data;
        },
    });
};

export const useUpdateMentorshipStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ requestId, status }) => {
            const response = await axios.patch(`/alumni/mentorship-requests/${requestId}/status`, { status });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['alumni-mentorship-requests']);
            toast.success('Mentorship status updated!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to update status');
        },
    });
};
