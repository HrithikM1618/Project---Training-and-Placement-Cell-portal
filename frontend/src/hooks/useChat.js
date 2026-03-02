import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

export const useChatContacts = () => {
    return useQuery({
        queryKey: ['chat-contacts'],
        queryFn: async () => {
            const response = await axios.get('/chat/contacts');
            return response.data;
        }
    });
};

export const useChatHistory = (userId) => {
    return useQuery({
        queryKey: ['chat-history', userId],
        queryFn: async () => {
            if (!userId) return [];
            const response = await axios.get(`/chat/${userId}`);
            return response.data;
        },
        enabled: !!userId,
        refetchInterval: 3000 // Simple short-polling for pseudo-realtime feel
    });
};

export const useSendMessage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ userId, content }) => {
            const response = await axios.post(`/chat/${userId}`, { content });
            return response.data;
        },
        onSuccess: (newMessage, variables) => {
            // Optimistically update the chat history
            queryClient.setQueryData(['chat-history', variables.userId], (oldData) => {
                if (!oldData) return [newMessage];
                return [...oldData, newMessage];
            });
            // Invalidate contacts to refresh latest message snippet
            queryClient.invalidateQueries({ queryKey: ['chat-contacts'] });
        },
        onError: (error) => {
            console.error('Error sending message:', error);
            toast.error(error.response?.data?.message || 'Failed to send message');
        }
    });
};
