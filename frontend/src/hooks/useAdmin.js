import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const response = await axios.get('/admin/users');
            return response.data;
        },
    });
};

export const useSystemStats = () => {
    return useQuery({
        queryKey: ['system-stats'],
        queryFn: async () => {
            const response = await axios.get('/admin/stats');
            return response.data;
        },
    });
};

export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (userId) => {
            await axios.delete(`/admin/users/${userId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['users']);
            toast.success('User deleted successfully');
        },
        onError: () => {
            toast.error('Failed to delete user');
        }
    });
};

export const useAnalytics = () => {
    return useQuery({
        queryKey: ['analytics'],
        queryFn: async () => {
            const response = await axios.get('/analytics/dashboard');
            return response.data;
        },
    });
};

export const useAllJobs = () => {
    return useQuery({
        queryKey: ['admin-jobs'],
        queryFn: async () => {
            const response = await axios.get('/admin/jobs');
            return response.data;
        },
    });
};

export const useAdminDeleteJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (jobId) => {
            await axios.delete(`/admin/jobs/${jobId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-jobs']);
            toast.success('Job deleted successfully');
        },
        onError: () => {
            toast.error('Failed to delete job');
        },
    });
};
export const useAllApplications = () => {
    return useQuery({
        queryKey: ['admin-applications'],
        queryFn: async () => {
            const response = await axios.get('/admin/applications');
            return response.data;
        },
    });
};

export const useUpdateApplicationStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ applicationId, status }) => {
            const response = await axios.patch(`/admin/applications/${applicationId}/status`, { status });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-applications']);
            queryClient.invalidateQueries(['system-stats']);
            toast.success('Application status updated');
        },
        onError: () => {
            toast.error('Failed to update application status');
        },
    });
};
