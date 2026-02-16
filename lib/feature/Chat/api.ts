import axiosInstance from '@/lib/core/api/client';
import { ChatRoom, Message, StartChatRequest, SendMessageRequest } from './types/chat';

export class ChatService {
    static async getRooms(): Promise<ChatRoom[]> {
        const res = await axiosInstance.get('/chat/rooms');
        return res.data;
    }

    static async getMessages(roomId: number): Promise<Message[]> {
        const res = await axiosInstance.get(`/chat/rooms/${roomId}/messages`);
        return res.data;
    }

    static async startChat(propertyId: number): Promise<ChatRoom> {
        const res = await axiosInstance.post<ChatRoom>('/chat/start', { property_id: propertyId });
        return res.data;
    }

    static async sendMessage(roomId: number, text: string): Promise<Message> {
        const res = await axiosInstance.post<Message>(`/chat/rooms/${roomId}/messages`, { text });
        return res.data;
    }
}
