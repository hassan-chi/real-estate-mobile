import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { Text } from '@/components/ui/text';
import { ChatRoom } from '@/lib/feature/Chat/types/chat';
import { formatDistanceToNow, isValid } from 'date-fns';
import { cn } from '@/lib/utils';
import { useRouter } from 'expo-router';

type ChatRoomItemProps = {
    room: ChatRoom;
};

export const ChatRoomItem = ({ room }: ChatRoomItemProps) => {
    const router = useRouter();

    return (
        <TouchableOpacity
            onPress={() => router.push(`/messages/${room.id}`)}
            className="flex-row items-center py-4 border-b border-border bg-background"
        >
            <View className="relative">
                {room.partner_image ? (
                    <Image
                        source={{ uri: room.partner_image }}
                        className="w-12 h-12 rounded-full bg-muted"
                    />
                ) : (
                    <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center">
                        <Text className="text-primary font-bold text-lg">
                            {room.partner_name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                )}
                {room.unread_count > 0 && (
                    <View className="absolute -top-1 -right-1 bg-destructive w-5 h-5 rounded-full items-center justify-center border-2 border-background">
                        <Text className="text-[10px] text-destructive-foreground font-bold">
                            {room.unread_count}
                        </Text>
                    </View>
                )}
            </View>

            <View className="flex-1 ml-3 gap-1">
                <View className="flex-row justify-between items-start">
                    <Text className="font-bold text-base line-clamp-1">{room.partner_name}</Text>
                    <Text className="text-xs text-muted-foreground">
                        {room.last_message_created_at && isValid(new Date(room.last_message_created_at))
                            ? formatDistanceToNow(new Date(room.last_message_created_at), { addSuffix: true })
                            : ''}
                    </Text>
                </View>

                <Text className="text-sm font-medium text-muted-foreground line-clamp-1">
                    {room.property_title}
                </Text>

                {room.last_message_text && (
                    <Text className={cn(
                        "text-sm line-clamp-1",
                        room.unread_count > 0 ? "text-foreground font-medium" : "text-muted-foreground"
                    )}>
                        {room.last_message_text}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
};
