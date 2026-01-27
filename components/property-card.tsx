import { View, Image, Pressable, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { BedDouble, Bath, Ruler, MapPin, Heart, Star } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { PropertyListItem } from '@/lib/feature/Property/types/property';
import { MEDIA_URL } from '@/lib/core/config/constants';


interface PropertyCardProps {
    property: PropertyListItem;
    onPress?: () => void;
}

export function PropertyCard({ property, onPress }: PropertyCardProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <Pressable
            onPress={onPress}
            className={cn(
                "bg-card rounded-3xl overflow-hidden shadow-sm border border-border/50 mb-5",
                "active:scale-[0.98] transition-all duration-200"
            )}
        >
            {/* Image Section */}
            <View className="relative h-60 w-full">
                <Image
                    source={{ uri: MEDIA_URL + property?.images?.filter((img) => img.is_cover)[0].url || 'https://via.placeholder.com/400x300?text=No+Image' }}
                    className="w-full h-full"
                    resizeMode="cover"
                />

                {/* Image Overlay Gradient (Optional for text readability if needed, keeping clean for now) */}
                <View className="absolute inset-0 bg-black/10" />

                {/* Status Badge */}
                <View className="absolute top-4 left-4 bg-background/90 px-3 py-1 rounded-full shadow-sm backdrop-blur-md">
                    <Text className="text-xs font-bold text-foreground uppercase tracking-wider">{property.property_type}</Text>
                </View>

                {/* Favorite Button */}
                <TouchableOpacity
                    className="absolute top-4 right-4 w-9 h-9 bg-background/90 rounded-full items-center justify-center shadow-sm backdrop-blur-md"
                    onPress={() => console.log('Favorite toggled')}
                >
                    <Heart size={18} color={isDarkMode ? "#fff" : "#000"} />
                </TouchableOpacity>

                {/* Price Tag (Floating) */}
                <View className="absolute bottom-4 left-4 bg-primary/95 px-4 py-2 rounded-xl shadow-lg">
                    <Text className="text-primary-foreground font-bold text-lg">
                        {formatPrice(property.price) + property?.currency?.symbol}
                        <Text className="text-primary-foreground/80 text-xs font-normal">
                            {property.listing_type ? `/${property.listing_type}` : ''}
                        </Text>
                    </Text>
                </View>
            </View>

            {/* Content Section */}
            <View className="p-5 gap-3">
                {/* Title & Rating */}
                <View className="flex-row justify-between items-start">
                    <View className="flex-1 mr-2">
                        <Text className="text-xl font-bold text-foreground leading-tight" numberOfLines={1}>
                            {property.title}
                        </Text>
                        <View className="flex-row items-center gap-1 mt-1">
                            <MapPin color={isDarkMode ? "#fff" : "#000"} size={14} />
                            <Text className="text-muted-foreground text-sm flex-1" numberOfLines={1}>
                                {property.province + ', ' + property.city}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Divider/Spacing */}
                <View className="h-[1px] bg-border/50 my-1" />

                {/* Specs */}
                <View className="flex-row justify-between items-center px-1">
                    <SpecComp icon={BedDouble} label={`${property.bedrooms} Beds`} />
                    <SpecComp icon={Bath} label={`${property.bathrooms} Baths`} />
                    <SpecComp icon={Ruler} label={`${property.area} sqft`} />
                </View>
            </View>
        </Pressable>
    );
}

function SpecComp({ icon: Icon, label }: { icon: any, label: string }) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    return (
        <View className="flex-row items-center gap-2">
            <View className={cn(
                "w-8 h-8 rounded-full items-center justify-center",
                isDarkMode ? "bg-muted/20" : "bg-primary/5"
            )}>
                <Icon size={16} color={isDarkMode ? "#fff" : "#000"} />
            </View>
            <Text className="text-sm font-medium text-muted-foreground">{label}</Text>
        </View>
    )
}
