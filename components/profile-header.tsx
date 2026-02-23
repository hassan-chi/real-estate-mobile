import { View, Image, ActivityIndicator, Alert } from 'react-native';
import { Text } from '@/components/ui/text';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Pencil } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import useAuth from '@/lib/feature/User/store/useAuth';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { UserService } from '@/lib/feature/User/api';
import { useQueryClient } from '@tanstack/react-query';
import { Toast } from 'toastify-react-native';
import { MEDIA_URL } from '@/lib/core/config/constants';

export function ProfileHeader() {
    const { user } = useAuth();
    const { colors } = useTheme();
    const [isUploading, setIsUploading] = useState(false);
    const queryClient = useQueryClient();

    const handlePickImage = async () => {
        // Request permission
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to grant camera roll permissions to upload an avatar.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            uploadAvatar(result.assets[0]);
        }
    };

    const uploadAvatar = async (asset: ImagePicker.ImagePickerAsset) => {
        setIsUploading(true);
        try {
            await UserService.uploadAvatar({
                uri: asset.uri,
                name: asset.fileName || 'avatar.jpg',
                type: asset.mimeType || 'image/jpeg',
                // Add explicit dimensions if needed by backend, though usually not required for multipart
            });

            // Invalidate user query to refresh data
            await queryClient.invalidateQueries({ queryKey: ['user'] });
            Toast.success('Avatar updated successfully');
        } catch (error) {
            console.error('Avatar upload error:', error);
            Toast.error('Failed to update avatar');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <View className="items-center py-6 bg-card rounded-b-3xl shadow-sm mb-6 border-b border-border">
            <View className="relative">
                <Avatar alt={user?.username || 'User Avatar'} className="h-24 w-24 border-4 border-background shadow-md">
                    <AvatarImage source={{ uri: user?.avatar ? MEDIA_URL + user?.avatar : 'https://github.com/shadcn.png' }} />
                    <AvatarFallback>
                        <Text className="text-2xl font-bold">{user?.username?.substring(0, 2).toUpperCase() || 'US'}</Text>
                    </AvatarFallback>
                </Avatar>

                <Button
                    variant="secondary"
                    size="icon"
                    className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-sm"
                    onPress={handlePickImage}
                    disabled={isUploading}
                >
                    {isUploading ? (
                        <ActivityIndicator size="small" color={colors.text} />
                    ) : (
                        <Pencil size={14} color={colors.text} />
                    )}
                </Button>
            </View>

            <View className="items-center mt-4 gap-1">
                <Text className="text-2xl font-bold">{user?.username || 'Guest User'}</Text>
                <Text className="text-muted-foreground">{user?.email || 'guest@example.com'}</Text>
            </View>

            <View className="flex-row gap-8 mt-6 w-full justify-center">
                <View className="items-center">
                    <Text className="font-bold text-lg">{user?.total_properties}</Text>
                    <Text className="text-xs text-muted-foreground uppercase tracking-wider">Properties</Text>
                </View>
                <View className="w-px h-full bg-border" />
                <View className="items-center">
                    <Text className="font-bold text-lg">{user?.total_sold_properties}</Text>
                    <Text className="text-xs text-muted-foreground uppercase tracking-wider">Sold</Text>
                </View>
                <View className="w-px h-full bg-border" />
                <View className="items-center">
                    <Text className="font-bold text-lg">{user?.total_rented_properties}</Text>
                    <Text className="text-xs text-muted-foreground uppercase tracking-wider">Rented</Text>
                </View>
            </View>
        </View>
    );
}
