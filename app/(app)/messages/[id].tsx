import React, { useEffect, useRef } from 'react';
import { View, FlatList, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useChatMessages } from '@/lib/feature/Chat/hooks/use-chat-messages';
import { useSendMessage } from '@/lib/feature/Chat/hooks/use-send-message';
import useUser from '@/lib/feature/User/hooks/use-user';
import { MessageBubble } from '@/components/chat/message-bubble';
import { ChatInput } from '@/components/chat/chat-input';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';
import { useUniwind } from 'uniwind';

export default function ChatRoomScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const roomId = Number(id);
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const { data: messages, isLoading: isMessagesLoading } = useChatMessages(roomId);
    const { mutate: sendMessage, isPending: isSending } = useSendMessage();
    const { data: user } = useUser(true);

    const flatListRef = useRef<FlatList>(null);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        if (messages && messages.length > 0) {
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [messages]);

    const handleSend = (text: string) => {
        sendMessage({ roomId, text });
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top", "bottom"]}>
            <Stack.Screen options={{ title: "Chat", headerBackTitle: "Messages", headerShown: true }} />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1"
                keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0} // Adjust based on header height
            >
                {isMessagesLoading ? (
                    <View className="flex-1 justify-center items-center">
                        <ActivityIndicator size="large" color={isDarkMode ? '#ffffff' : '#000000'} />
                    </View>
                ) : (
                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                            <MessageBubble
                                message={item}
                                isMe={item.sender_id === user?.id}
                            />
                        )}
                        contentContainerStyle={{ padding: 16 }}
                        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
                    />
                )}

                <ChatInput onSend={handleSend} isLoading={isSending} />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
