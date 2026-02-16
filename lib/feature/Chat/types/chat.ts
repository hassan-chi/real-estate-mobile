export type ChatRoom = {
    id: number;
    partner_id: number;
    partner_name: string;
    partner_image?: string;
    property_id: number;
    property_title: string;
    property_image?: string;
    last_message?: {
        id: number;
        text: string;
        sender_id: number;
        sender_name: string;
        is_read: boolean;
        created_at: string;
    };
    last_message_text?: string;
    last_message_is_read?: boolean;
    last_message_created_at?: string;
    unread_count: number;
    updated_at: string;
};

export type Message = {
    id: number;
    text: string;
    sender_id: number;
    sender_name: string;
    is_read: boolean;
    created_at: string;
};

export type StartChatRequest = {
    property_id: number;
};

export type SendMessageRequest = {
    text: string;
};
