import { View, Image, Pressable, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { Badge } from '@/components/ui/badge';
import { BedDouble, Bath, Ruler, MapPin, Heart, Star } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';

export interface Property {
    id: string;
    title?: string;
    image: string;
    price: number;
    type: 'Apartment' | 'House';
    location: string;
    beds: number;
    baths: number;
    area: number;
    rating?: number;
    period?: string;
}

interface PropertyCardProps {
    property: Property;
    onPress?: () => void;
}

export function PropertyCard({ property, onPress }: PropertyCardProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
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
                    source={{ uri: property.image }}
                    className="w-full h-full"
                    resizeMode="cover"
                />

                {/* Image Overlay Gradient (Optional for text readability if needed, keeping clean for now) */}
                <View className="absolute inset-0 bg-black/10" />

                {/* Status Badge */}
                <View className="absolute top-4 left-4 bg-background/90 px-3 py-1 rounded-full shadow-sm backdrop-blur-md">
                    <Text className="text-xs font-bold text-foreground uppercase tracking-wider">{property.type}</Text>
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
                        {formatPrice(property.price)}
                        <Text className="text-primary-foreground/80 text-xs font-normal">
                            {property.period ? `/${property.period}` : ''}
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
                            {property.title || property.location.split(',')[0]}
                        </Text>
                        <View className="flex-row items-center gap-1 mt-1">
                            <MapPin size={14} className="text-muted-foreground" />
                            <Text className="text-muted-foreground text-sm flex-1" numberOfLines={1}>
                                {property.location}
                            </Text>
                        </View>
                    </View>

                    {property.rating && (
                        <View className="flex-row items-center gap-1 bg-secondary/30 px-2 py-1 rounded-md">
                            <Star size={12} fill="#eab308" stroke="#eab308" />
                            <Text className="text-xs font-bold">{property.rating}</Text>
                        </View>
                    )}
                </View>

                {/* Divider/Spacing */}
                <View className="h-[1px] bg-border/50 my-1" />

                {/* Specs */}
                <View className="flex-row justify-between items-center px-1">
                    <SpecComp icon={BedDouble} label={`${property.beds} Beds`} />
                    <SpecComp icon={Bath} label={`${property.baths} Baths`} />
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
                <Icon size={16} className={isDarkMode ? "text-muted-foreground" : "text-primary/70"} />
            </View>
            <Text className="text-sm font-medium text-muted-foreground">{label}</Text>
        </View>
    )
}
