import React from 'react';
import { View, FlatList, ActivityIndicator, TouchableOpacity, RefreshControl } from 'react-native';
import { Text } from '@/components/ui/text';
import { useGetMyLeads } from '@/lib/feature/Leads/hooks/use-get-my-leads';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Stack, useRouter } from 'expo-router';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { Phone, MessageSquare, DollarSign, Info, Calendar, Home } from 'lucide-react-native';

export default function MyRequestsScreen() {
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        refetch,
        isRefetching
    } = useGetMyLeads();
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const router = useRouter();

    const leads = data?.pages.flatMap((page) => page.items) || [];

    const getIcon = (type: string) => {
        switch (type) {
            case 'call': return Phone;
            case 'details': return Info;
            case 'rent': return DollarSign;
            case 'purchase': return DollarSign;
            default: return MessageSquare;
        }
    };

    const StatusBadge = ({ status }: { status: string }) => {
        let bgClass = 'bg-gray-100';
        let textClass = 'text-gray-600';

        switch (status) {
            case 'new':
                bgClass = 'bg-blue-100 dark:bg-blue-900/30';
                textClass = 'text-blue-700 dark:text-blue-300';
                break;
            case 'contacted':
                bgClass = 'bg-yellow-100 dark:bg-yellow-900/30';
                textClass = 'text-yellow-700 dark:text-yellow-300';
                break;
            case 'closed':
                bgClass = 'bg-green-100 dark:bg-green-900/30';
                textClass = 'text-green-700 dark:text-green-300';
                break;
            case 'cancelled':
                bgClass = 'bg-red-100 dark:bg-red-900/30';
                textClass = 'text-red-700 dark:text-red-300';
                break;
        }

        return (
            <View className={cn("px-2 py-0.5 rounded text-xs font-medium", bgClass)}>
                <Text className={cn("text-xs capitalize", textClass)}>{status}</Text>
            </View>
        );
    };

    const renderItem = ({ item }: { item: any }) => {
        const Icon = getIcon(item.request_type);
        return (
            <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => router.push(`/(app)/(secured)/property/${item.property_id}`)}
                className={cn(
                    "p-4 mb-3 rounded-xl border",
                    isDarkMode ? "bg-muted/10 border-border" : "bg-white border-gray-100"
                )}
            >
                <View className="flex-row justify-between items-start mb-2">
                    <View className="flex-row items-center gap-2 flex-1 mr-2">
                        <View className={cn("p-2 rounded-full", isDarkMode ? "bg-muted/20" : "bg-gray-50")}>
                            <Icon size={16} color={isDarkMode ? "#fff" : "#000"} />
                        </View>
                        <View className="flex-1">
                            <Text className="font-semibold text-base" numberOfLines={1}>{item.property_title}</Text>
                            <Text className="text-xs text-muted-foreground capitalize">{item.request_type} Request</Text>
                        </View>
                    </View>
                    <StatusBadge status={item.status} />
                </View>

                {item.message && (
                    <Text className="text-sm text-muted-foreground mb-3 leading-5" numberOfLines={2}>
                        {item.message}
                    </Text>
                )}

                <View className="flex-row items-center gap-4 pt-3 border-t border-border/50">
                    <View className="flex-row items-center gap-1.5">
                        <Calendar size={12} className="text-muted-foreground" color={isDarkMode ? "#a3a3a3" : "#9ca3af"} />
                        <Text className="text-xs text-muted-foreground">
                            {new Date(item.created_at).toLocaleDateString()}
                        </Text>
                    </View>
                    <View className="flex-row items-center gap-1.5">
                        <Home size={12} className="text-muted-foreground" color={isDarkMode ? "#a3a3a3" : "#9ca3af"} />
                        <Text className="text-xs text-muted-foreground">
                            ID: {item.property_id}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={{ top: 'off' }}>
            <Stack.Screen options={{ title: 'My Requests', headerBackTitle: 'Profile', headerShown: true }} />

            <FlatList
                data={leads}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ padding: 16 }}
                onEndReached={() => {
                    if (hasNextPage && !isFetchingNextPage) {
                        fetchNextPage();
                    }
                }}
                onEndReachedThreshold={0.5}
                refreshControl={
                    <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
                }
                ListEmptyComponent={
                    !isLoading ? (
                        <View className="items-center justify-center py-20">
                            <MessageSquare size={48} className="text-muted-foreground mb-4 opacity-50" color="gray" />
                            <Text className="text-lg font-medium text-foreground">No requests found</Text>
                            <Text className="text-sm text-muted-foreground mt-1 text-center max-w-[250px]">
                                You haven't sent any property requests yet.
                            </Text>
                        </View>
                    ) : null
                }
                ListFooterComponent={
                    isFetchingNextPage || isLoading ? (
                        <View className="py-4">
                            <ActivityIndicator />
                        </View>
                    ) : null
                }
            />
        </SafeAreaView>
    );
}
