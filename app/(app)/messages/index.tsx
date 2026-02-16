import React, { useState, useMemo } from 'react';
import { View, FlatList, ActivityIndicator, TextInput, RefreshControl, Platform } from 'react-native';
import { Stack } from 'expo-router';
import { Text } from '@/components/ui/text';
import { useChatRooms } from '@/lib/feature/Chat/hooks/use-chat-rooms';
import { ChatRoomItem } from '@/components/chat/chat-room-item';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { MessageSquare, Search } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';

export default function MessagesScreen() {
    const { data: rooms, isLoading, isError, refetch, isRefetching } = useChatRooms();
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const [searchQuery, setSearchQuery] = useState('');

    const filteredRooms = useMemo(() => {
        if (!rooms) return [];
        if (!searchQuery) return rooms;
        return rooms.filter(room =>
            room?.partner_name?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
            room?.property_title?.toLowerCase()?.includes(searchQuery.toLowerCase())
        );
    }, [rooms, searchQuery]);

    if (isLoading) {
        return (
            <SafeAreaView className="flex-1 bg-background justify-center items-center">
                <Stack.Screen options={{ headerShown: true, title: 'Messages' }} />
                <ActivityIndicator size="large" color={isDarkMode ? '#ffffff' : '#000000'} />
            </SafeAreaView>
        );
    }

    if (isError) {
        return (
            <SafeAreaView className="flex-1 bg-background justify-center items-center p-4">
                <Stack.Screen options={{ headerShown: true, title: 'Messages' }} />
                <Text className="text-destructive text-lg font-bold mb-2">Error loading conversations</Text>
                <Text className="text-muted-foreground text-center" onPress={() => refetch()}>
                    Tap to retry
                </Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["bottom"]}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: 'Messages',
                    headerBackTitle: 'Back',
                }}
            />

            <FlatList
                data={filteredRooms}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <ChatRoomItem room={item} />}
                contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20, paddingTop: 8 }}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View className="px-4 py-2 bg-background border-b border-border/50 pb-4">
                        <View className="flex-row items-center bg-muted/20 rounded-xl px-3 py-2.5 overflow-hidden">
                            <Search size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} className="mr-2" />
                            <TextInput
                                className={cn(
                                    "flex-1 text-base leading-5",
                                    isDarkMode ? "text-white" : "text-black"
                                )}
                                placeholder="Search conversations..."
                                placeholderTextColor={isDarkMode ? "#9ca3af" : "#9ca3af"}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                returnKeyType="search"
                                clearButtonMode="while-editing"
                            />
                        </View>
                    </View>
                }
                refreshControl={
                    <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={isDarkMode ? "#fff" : "#000"} />
                }
                ListEmptyComponent={
                    <View className="justify-center items-center p-8 mt-10">
                        <View className="bg-muted/10 p-6 rounded-full mb-4">
                            <MessageSquare size={48} color={isDarkMode ? '#525252' : '#9ca3af'} />
                        </View>
                        <Text className="text-xl font-bold mb-2 text-center">
                            {searchQuery ? "No results found" : "No messages yet"}
                        </Text>
                        <Text className="text-muted-foreground text-center">
                            {searchQuery
                                ? "Try a different search term"
                                : "Start a conversation by contacting an agent from a property page."}
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}
