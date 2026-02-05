import { View, FlatList, Pressable, ActivityIndicator, Platform } from 'react-native';
import { Stack, router } from 'expo-router';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useTheme } from '@react-navigation/native';
import { ChevronLeft, Bell, BellOff, CheckCheck } from 'lucide-react-native';
import { useGetNotifications } from '@/lib/feature/Notification/hooks/use-get-notifications';
import { useMarkNotificationRead } from '@/lib/feature/Notification/hooks/use-mark-notification-read';
import { useMarkAllRead } from '@/lib/feature/Notification/hooks/use-mark-all-read';
import { Notification } from '@/lib/feature/Notification/types/notification';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/button';

export default function NotificationsPage() {
    const { colors, dark } = useTheme();
    const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, refetch } = useGetNotifications();
    const markAsRead = useMarkNotificationRead();
    const markAllRead = useMarkAllRead();

    const notifications = data?.pages.flatMap((page) => page.items) ?? [];

    const handleNotificationPress = (notification: Notification) => {
        if (!notification.is_read) {
            markAsRead.mutate(notification.id);
        }

        // Navigate to related property if available
        if (notification.related_property_id) {
            router.push(`/property/${notification.related_property_id}`);
        }
    };

    const handleMarkAllRead = () => {
        markAllRead.mutate();
    };

    const renderNotificationItem = ({ item }: { item: Notification }) => (
        <Pressable
            onPress={() => handleNotificationPress(item)}
            className={`mx-4 mb-3 rounded-2xl p-4 ${item.is_read
                ? 'bg-muted/30'
                : dark ? 'bg-primary/10 border border-primary/20' : 'bg-primary/5 border border-primary/10'
                }`}
        >
            <View className="flex-row items-start gap-3">
                <View className={`rounded-full p-2 ${item.is_read ? 'bg-muted' : 'bg-primary/20'}`}>
                    <Bell size={18} color={item.is_read ? colors.text : colors.primary} />
                </View>
                <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1">
                        <Text className={`font-semibold ${!item.is_read ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {item.title}
                        </Text>
                        {!item.is_read && (
                            <View className="bg-primary h-2 w-2 rounded-full" />
                        )}
                    </View>
                    <Text className="text-muted-foreground text-sm mb-2" numberOfLines={2}>
                        {item.message}
                    </Text>
                    <Text className="text-muted-foreground/70 text-xs">
                        {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })}
                    </Text>
                </View>
            </View>
        </Pressable>
    );

    const renderEmptyState = () => (
        <View className="flex-1 items-center justify-center py-20">
            <View className="bg-muted/30 rounded-full p-6 mb-4">
                <BellOff size={48} color={dark ? '#fff' : '#000'} style={{ opacity: 0.7 }} />
            </View>
            <Text className="text-muted-foreground text-center text-lg font-medium mb-2">
                No notifications yet
            </Text>
            <Text className="text-muted-foreground/70 text-center text-sm px-8">
                When you receive notifications, they will appear here
            </Text>
        </View>
    );

    const renderFooter = () => {
        if (!isFetchingNextPage) return null;
        return (
            <View className="py-4">
                <ActivityIndicator />
            </View>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-background" edges={{ top: 'off' }}>
            <Stack.Screen options={{
                headerShown: true, title: 'Notifications', headerBackTitle: "back", headerRight: () =>
                    <Button
                        variant="ghost"
                        size="sm"
                        onPress={handleMarkAllRead}
                        disabled={markAllRead.isPending}
                    >
                        <CheckCheck size={18} color={colors.primary} />
                    </Button>
            }} />

            {/* Content */}
            {isLoading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" />
                </View>
            ) : (
                <FlatList
                    data={notifications}
                    renderItem={renderNotificationItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ paddingTop: 16, paddingBottom: 24, flexGrow: 1 }}
                    ListEmptyComponent={renderEmptyState}
                    ListFooterComponent={renderFooter}
                    onEndReached={() => {
                        if (hasNextPage && !isFetchingNextPage) {
                            fetchNextPage();
                        }
                    }}
                    onEndReachedThreshold={0.5}
                    onRefresh={refetch}
                    refreshing={false}
                />
            )}
        </SafeAreaView>
    );
}
