import { View, Image } from 'react-native';
import { Text } from '@/components/ui/text';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Pencil } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import useAuth from '@/lib/feature/User/store/useAuth';

export function ProfileHeader() {
    const { user } = useAuth();
    const { colors } = useTheme();

    return (
        <View className="items-center py-6 bg-card rounded-b-3xl shadow-sm mb-6 border-b border-border">
            <View className="relative">
                <Avatar alt='' className="h-24 w-24 border-4 border-background shadow-md">
                    <AvatarImage source={{ uri: 'https://github.com/shadcn.png' }} />
                    <AvatarFallback>
                        <Text className="text-2xl font-bold">{user?.username?.substring(0, 2).toUpperCase() || 'US'}</Text>
                    </AvatarFallback>
                </Avatar>
                <Button variant="secondary" size="icon" className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-sm">
                    <Pencil size={14} color={colors.text} />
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
