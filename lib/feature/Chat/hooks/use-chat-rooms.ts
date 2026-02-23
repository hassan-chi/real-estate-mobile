import { useQuery } from '@tanstack/react-query';
import { ChatService } from '../api';
import { ChatRoom } from '../types/chat';

export const useChatRooms = () => {
    return useQuery<ChatRoom[], Error>({
        queryKey: ['chat', 'rooms'],
        queryFn: ChatService.getRooms,
    });
};
