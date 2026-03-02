import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useStudentProfile = () => {
    return useQuery({
        queryKey: ['student-profile'],
        queryFn: async () => {
            const response = await axios.get('/profile/student');
            return response.data;
        },
    });
};

export const useUpdateStudentProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data) => {
            const response = await axios.put('/profile/student', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['student-profile'] });
            toast.success('Profile updated successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        },
    });
};

export const useCompanyProfile = () => {
    return useQuery({
        queryKey: ['company-profile'],
        queryFn: async () => {
            const response = await axios.get('/profile/company');
            return response.data;
        },
    });
};

export const useUpdateCompanyProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data) => {
            const response = await axios.put('/profile/company', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['company-profile'] });
            toast.success('Company profile updated successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        },
    });
};
