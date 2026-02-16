import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { Message } from '@/lib/feature/Chat/types/chat';
import { format } from 'date-fns';

type MessageBubbleProps = {
    message: Message;
    isMe: boolean;
};

export const MessageBubble = ({ message, isMe }: MessageBubbleProps) => {
    return (
        <View className={cn("mb-4 flex-row", isMe ? "justify-end" : "justify-start")}>
            <View
                className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-3",
                    isMe ? "bg-primary rounded-tr-sm" : "bg-muted/10 rounded-tl-sm"
                )}
            >
                <Text
                    className={cn(
                        "text-base",
                        isMe ? "text-primary-foreground" : "text-foreground"
                    )}
                >
                    {message.text}
                </Text>
                <Text
                    className={cn(
                        "text-[10px] mt-1 text-right",
                        isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}
                >
                    {format(new Date(message.created_at), 'HH:mm')}
                </Text>
            </View>
        </View>
    );
};
