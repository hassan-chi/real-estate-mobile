import { useQuery } from '@tanstack/react-query';
import { ChatService } from '../api';
import { Message } from '../types/chat';

export const useChatMessages = (roomId: number, enabled: boolean = true) => {
    return useQuery<Message[], Error>({
        queryKey: ['chat', 'messages', roomId],
        queryFn: () => ChatService.getMessages(roomId),
        enabled: enabled && !!roomId,
        refetchInterval: 3000, // Poll every 3 seconds
        refetchIntervalInBackground: false, // Stop polling when app is backgrounded
    });
};
