import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChatService } from '../api';
import { Message } from '../types/chat';
import useUser from '@/lib/feature/User/hooks/use-user';
import useAuth from '@/lib/feature/User/store/useAuth';

export const useSendMessage = () => {
    const queryClient = useQueryClient();
    const { isAuthenticated } = useAuth();
    const { data: user } = useUser(isAuthenticated);

    return useMutation<Message, Error, { roomId: number; text: string }, { previousMessages?: Message[] }>({
        mutationFn: ({ roomId, text }) => ChatService.sendMessage(roomId, text),
        onMutate: async ({ roomId, text }) => {
            // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
            await queryClient.cancelQueries({ queryKey: ['chat', 'messages', roomId] });

            // Snapshot the previous value
            const previousMessages = queryClient.getQueryData<Message[]>(['chat', 'messages', roomId]);

            // Optimistically update to the new value
            if (previousMessages && user) {
                const optimisticMessage: Message = {
                    id: Math.random(), // Temporary ID
                    text,
                    sender_id: user.id, // Use actual user ID
                    sender_name: user.username,
                    is_read: false,
                    created_at: new Date().toISOString(),
                };

                queryClient.setQueryData<Message[]>(['chat', 'messages', roomId], (old) => [
                    ...(old || []),
                    optimisticMessage
                ]);
            }

            return { previousMessages };
        },
        onError: (err, variables, context) => {
            if (context?.previousMessages) {
                queryClient.setQueryData(['chat', 'messages', variables.roomId], context.previousMessages);
            }
        },
        onSettled: (data, error, variables) => {
            queryClient.invalidateQueries({ queryKey: ['chat', 'messages', variables.roomId] });
            queryClient.invalidateQueries({ queryKey: ['chat', 'rooms'] });
        },
    });
};
