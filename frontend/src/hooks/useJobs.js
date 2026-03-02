import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useJobs = (searchTerm) => {
    return useQuery({
        queryKey: ['jobs', searchTerm],
        queryFn: async () => {
            const params = {};
            if (searchTerm) {
                params.search = searchTerm;
            }
            const response = await axios.get('/jobs', { params });
            return response.data;
        },
    });
};

export const useJob = (id) => {
    return useQuery({
        queryKey: ['jobs', id],
        queryFn: async () => {
            const response = await axios.get(`/jobs/${id}`);
            return response.data;
        },
        enabled: !!id,
    });
};

export const useJobPrediction = (id) => {
    return useQuery({
        queryKey: ['jobs', 'prediction', id],
        queryFn: async () => {
            const response = await axios.get(`/jobs/${id}/prediction`);
            return response.data;
        },
        enabled: !!id,
    });
};

export const useCreateJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (jobData) => {
            const response = await axios.post('/jobs', jobData);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['jobs']);
            toast.success('Job posted successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to post job');
        },
    });
};

export const useCompanyJobs = () => {
    return useQuery({
        queryKey: ['company-jobs'],
        queryFn: async () => {
            const response = await axios.get('/jobs/my-jobs');
            return response.data;
        },
    });
};

export const useDeleteJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (jobId) => {
            await axios.delete(`/jobs/${jobId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['company-jobs']);
            toast.success('Job deleted successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to delete job');
        },
    });
};

export const useUpdateJobStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ jobId, status }) => {
            const response = await axios.patch(`/jobs/${jobId}/status`, { status });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['company-jobs']);
            toast.success('Job status updated!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to update job status');
        },
    });
};

export const useUpdateJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ jobId, data }) => {
            const response = await axios.put(`/jobs/${jobId}`, data);
            return response.data;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries(['company-jobs']);
            queryClient.invalidateQueries(['jobs', variables.jobId]);
            toast.success('Job updated successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to update job');
        },
    });
};
