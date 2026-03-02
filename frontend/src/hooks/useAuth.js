import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export const useLogin = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: async (credentials) => {
            const response = await axios.post('/auth/authenticate', credentials);
            return response.data;
        },
        onSuccess: (data) => {
            // Decode JWT to get user info (simple base64 decode)
            const payload = JSON.parse(atob(data.token.split('.')[1]));
            const user = {
                email: payload.sub,
                role: payload.role || 'STUDENT',
            };
            setAuth(user, data.token);
            toast.success('Login successful!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Login failed');
        },
    });
};

export const useRegister = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: async (userData) => {
            const response = await axios.post('/auth/register', userData);
            return response.data;
        },
        onSuccess: (data) => {
            const payload = JSON.parse(atob(data.token.split('.')[1]));
            const user = {
                email: payload.sub,
                role: payload.role || 'STUDENT',
            };
            setAuth(user, data.token);
            toast.success('Registration successful!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Registration failed');
        },
    });
};

export const useLogout = () => {
    const logout = useAuthStore((state) => state.logout);
    const queryClient = useQueryClient();

    return () => {
        logout();
        queryClient.clear();
        toast.success('Logged out successfully');
    };
};
