import { useRef } from 'react';
import { View, Image, Pressable, TouchableOpacity, Alert } from 'react-native';
import { Text } from '@/components/ui/text';
import { BedDouble, Bath, Ruler, MapPin, Pencil, Trash2 } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { PropertyListItem } from '@/lib/feature/Property/types/property';
import { MEDIA_URL } from '@/lib/core/config/constants';
import { LinearGradient } from 'expo-linear-gradient';
import { DeleteConfirmationSheet } from '@/components/delete-confirmation-sheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface MyPropertyCardProps {
    property: PropertyListItem;
    onEdit?: () => void;
    onDelete?: () => void;
    isDeleting?: boolean;
}

export function MyPropertyCard({ property, onEdit, onDelete, isDeleting }: MyPropertyCardProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const deleteSheetRef = useRef<BottomSheetModal>(null);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            maximumFractionDigits: 0,
        }).format(price);
    };

    const coverImage = property?.images?.find((img) => img.is_cover)?.url || property?.images?.[0]?.url;

    const handleDelete = () => {
        deleteSheetRef.current?.present();
    };

    const handleConfirmDelete = () => {
        onDelete?.();
        deleteSheetRef.current?.dismiss();
    };

    return (
        <View
            className={cn(
                "bg-card rounded-2xl overflow-hidden mb-4",
                isDarkMode ? "shadow-lg shadow-black/30" : "shadow-md shadow-black/10",
                isDeleting && "opacity-50"
            )}
        >
            {/* Image Section */}
            <View className="relative h-44 w-full">
                <Image
                    source={{ uri: coverImage ? MEDIA_URL + coverImage : 'https://via.placeholder.com/400x300?text=No+Image' }}
                    className="w-full h-full"
                    resizeMode="cover"
                />

                {/* Bottom Gradient */}
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.7)']}
                    className="absolute bottom-0 left-0 right-0 h-24"
                />

                {/* Listing Type Badge */}
                <View className={cn(
                    "absolute top-3 left-3 px-3 py-1.5 rounded-full",
                    property.listing_type === 'sale'
                        ? "bg-emerald-500"
                        : "bg-blue-500"
                )}>
                    <Text className="text-white text-xs font-bold uppercase tracking-wide">
                        For {property.listing_type}
                    </Text>
                </View>

                {/* Price Tag */}
                <View className="absolute bottom-3 left-3">
                    <View className="flex-row items-baseline">
                        <Text className="text-white text-xl font-bold">
                            {property?.currency?.symbol}{formatPrice(property.price)}
                        </Text>
                        {property.listing_type === 'rent' && (
                            <Text className="text-white/70 text-sm font-medium ml-1">
                                /month
                            </Text>
                        )}
                    </View>
                </View>
            </View>

            {/* Content Section */}
            <View className="p-4 gap-3">
                {/* Title & Location */}
                <View>
                    <Text className="text-base font-bold text-foreground leading-tight" numberOfLines={1}>
                        {property.title}
                    </Text>
                    <View className="flex-row items-center gap-1.5 mt-1">
                        <MapPin size={12} color={isDarkMode ? "#9ca3af" : "#6b7280"} />
                        <Text className="text-muted-foreground text-xs flex-1" numberOfLines={1}>
                            {property.province}, {property.city}
                        </Text>
                    </View>
                </View>

                {/* Specs Row */}
                <View className="flex-row items-center gap-4">
                    <View className="flex-row items-center gap-1">
                        <BedDouble size={14} color={isDarkMode ? "#9ca3af" : "#6b7280"} />
                        <Text className="text-xs text-muted-foreground">{property.bedrooms}</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                        <Bath size={14} color={isDarkMode ? "#9ca3af" : "#6b7280"} />
                        <Text className="text-xs text-muted-foreground">{property.bathrooms}</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                        <Ruler size={14} color={isDarkMode ? "#9ca3af" : "#6b7280"} />
                        <Text className="text-xs text-muted-foreground">{property.area} m²</Text>
                    </View>
                </View>

                {/* Action Buttons */}
                <View className="flex-row gap-2 pt-2 border-t border-border">
                    <TouchableOpacity
                        onPress={onEdit}
                        disabled={isDeleting}
                        className={cn(
                            "flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-xl",
                            isDarkMode ? "bg-primary/20" : "bg-primary/10"
                        )}
                    >
                        <Pencil size={16} color={isDarkMode ? "#60a5fa" : "#2563eb"} />
                        <Text className="text-primary font-semibold text-sm">Edit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleDelete}
                        disabled={isDeleting}
                        className={cn(
                            "flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-xl",
                            isDarkMode ? "bg-destructive/20" : "bg-destructive/10"
                        )}
                    >
                        <Trash2 size={16} color="#ef4444" />
                        <Text className="text-destructive font-semibold text-sm">
                            {isDeleting ? 'Deleting...' : 'Delete'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            <DeleteConfirmationSheet
                ref={deleteSheetRef}
                onConfirm={handleConfirmDelete}
                title="Delete Property"
                description={`Are you sure you want to delete "${property.title}"? This action cannot be undone.`}
                isDeleting={isDeleting}
            />
        </View>
    );
}
