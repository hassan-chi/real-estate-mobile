import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChatService } from '../api';
import { ChatRoom } from '../types/chat';

export const useStartChat = () => {
    const queryClient = useQueryClient();

    return useMutation<ChatRoom, Error, number>({
        mutationFn: (propertyId) => ChatService.startChat(propertyId),
        onSuccess: (newRoom) => {
            // Invalidate rooms list to show the new chat
            queryClient.invalidateQueries({ queryKey: ['chat', 'rooms'] });
        },
    });
};
