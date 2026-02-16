import React, { useCallback, useMemo } from 'react';
import { View, FlatList, ActivityIndicator, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useUniwind } from 'uniwind';
import { Plus, Home } from 'lucide-react-native';
import { useGetMyProperties } from '@/lib/feature/Property/hooks/use-get-my-properties';
import { useDeleteProperty } from '@/lib/feature/Property/hooks/use-delete-property';
import { MyPropertyCard } from '@/components/my-property-card';
import type { PropertyListItem } from '@/lib/feature/Property/types/property';
import { Toast } from 'toastify-react-native';
import useAuth from '@/lib/feature/User/store/useAuth';

export default function MyPropertiesScreen() {
    const { theme } = useUniwind();
    const router = useRouter();
    const { user } = useAuth();
    const isDarkMode = theme === 'dark';

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        refetch,
        isRefetching,
    } = useGetMyProperties();

    const deleteProperty = useDeleteProperty();

    // Flatten pages into a single array of properties
    const properties = useMemo(() => {
        return data?.pages.flatMap(page => page.items) ?? [];
    }, [data]);

    const handleLoadMore = useCallback(() => {
        if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    const handleEdit = useCallback((id: number) => {
        // Navigate to edit screen (you can implement this later)
        router.push(`/property/edit/${id}`);
    }, [router]);

    const handleDelete = useCallback((id: number) => {
        deleteProperty.mutate(id, {
            onSuccess: () => {
                Toast.success('Property deleted successfully');
            },
            onError: () => {
                Toast.error('Failed to delete property');
            },
        });
    }, [deleteProperty]);

    const renderPropertyItem = useCallback(({ item }: { item: PropertyListItem }) => (
        <MyPropertyCard
            property={item}
            onEdit={() => handleEdit(item.id)}
            onDelete={() => handleDelete(item.id)}
            isDeleting={deleteProperty.isPending && deleteProperty.variables === item.id}
        />
    ), [handleEdit, handleDelete, deleteProperty.isPending, deleteProperty.variables]);

    const renderFooter = useCallback(() => {
        if (!isFetchingNextPage) return null;
        return (
            <View className="py-4 items-center">
                <ActivityIndicator size="small" color={isDarkMode ? '#fff' : '#000'} />
            </View>
        );
    }, [isFetchingNextPage, isDarkMode]);

    const renderEmpty = useCallback(() => {
        if (isLoading) return null;
        return (
            <View className="flex-1 items-center justify-center py-20">
                <View className="w-20 h-20 rounded-full bg-muted/30 items-center justify-center mb-4">
                    <Home size={40} color={isDarkMode ? '#525252' : '#9ca3af'} />
                </View>
                <Text className="text-foreground text-xl font-bold mb-2">No properties yet</Text>
                <Text className="text-muted-foreground text-center mb-6 px-8">
                    Start by adding your first property listing
                </Text>
                {user?.subscription?.active && (
                    <TouchableOpacity
                        onPress={() => router.push('/property/create')}
                        className="bg-primary px-6 py-3 rounded-xl flex-row items-center gap-2"
                    >
                        <Plus size={20} color={isDarkMode ? '#000' : '#fff'} />
                        <Text className="text-primary-foreground font-semibold">Add Property</Text>
                    </TouchableOpacity>
                )}
            </View>
        );
    }, [isLoading, isDarkMode, router, user]);

    return (
        <SafeAreaView className="flex-1 bg-background" edges={{ top: 'off' }}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    title: 'My Properties',
                    headerBackTitle: 'Back',
                    headerRight: () => user?.subscription?.active ? (
                        <TouchableOpacity
                            onPress={() => router.push('/property/create')}
                            className="mr-2"
                        >
                            <Plus size={24} color={isDarkMode ? '#fff' : '#000'} />
                        </TouchableOpacity>
                    ) : null,
                }}
            />

            <View className="flex-1 px-4">
                {isLoading ? (
                    <View className="flex-1 items-center justify-center">
                        <ActivityIndicator size="large" color={isDarkMode ? '#fff' : '#000'} />
                        <Text className="text-muted-foreground mt-4">Loading your properties...</Text>
                    </View>
                ) : isError ? (
                    <View className="flex-1 items-center justify-center">
                        <Text className="text-destructive text-lg">Failed to load properties</Text>
                        <TouchableOpacity
                            onPress={() => refetch()}
                            className="mt-4 bg-primary px-6 py-2 rounded-lg"
                        >
                            <Text className="text-primary-foreground font-medium">Retry</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={properties}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderPropertyItem}
                        contentContainerStyle={{ paddingTop: 16, paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter}
                        ListEmptyComponent={renderEmpty}
                        refreshControl={
                            <RefreshControl
                                refreshing={isRefetching}
                                onRefresh={refetch}
                                tintColor={isDarkMode ? '#fff' : '#000'}
                            />
                        }
                    />
                )}
            </View>
        </SafeAreaView>
    );
}
