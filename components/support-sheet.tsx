import React, { forwardRef, useMemo } from 'react';
import { View, Linking, Pressable, Image, ActivityIndicator } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { Text } from '@/components/ui/text';
import { useGetSupportItems } from '@/lib/feature/Support/hooks/use-get-support-items';
import { ExternalLink, FileQuestion } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import { MEDIA_URL } from '@/lib/core/config/constants';

export interface SupportSheetRef {
    present: () => void;
    dismiss: () => void;
}

export const SupportSheet = forwardRef<SupportSheetRef>((props, ref) => {
    const { colors, dark } = useTheme();
    const bottomSheetRef = React.useRef<BottomSheetModal>(null);
    const { data: supportItems, isLoading } = useGetSupportItems();

    const snapPoints = useMemo(() => ['50%', '75%'], []);

    React.useImperativeHandle(ref, () => ({
        present: () => bottomSheetRef.current?.present(),
        dismiss: () => bottomSheetRef.current?.dismiss(),
    }));

    const renderBackdrop = React.useCallback(
        (props: any) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
                opacity={0.5}
            />
        ),
        []
    );

    const handleItemPress = (link: string) => {
        if (link) {
            Linking.openURL(link).catch((err) =>
                console.error('Failed to open support link:', err)
            );
        }
    };

    return (
        <BottomSheetModal
            ref={bottomSheetRef}
            index={1}
            snapPoints={snapPoints}
            backdropComponent={renderBackdrop}
            backgroundStyle={{ backgroundColor: dark ? '#1C1C1E' : '#FFFFFF' }}
            handleIndicatorStyle={{ backgroundColor: dark ? '#48484A' : '#D1D1D6' }}
        >
            <BottomSheetScrollView contentContainerStyle={{ padding: 20 }}>
                <Text className="text-xl font-bold mb-1">Help Center</Text>
                <Text className="text-muted-foreground text-sm mb-5">
                    Browse support articles
                </Text>

                {isLoading ? (
                    <View className="items-center justify-center py-8">
                        <ActivityIndicator size="large" color={colors.primary} />
                        <Text className="text-muted-foreground text-sm mt-3">Loading...</Text>
                    </View>
                ) : supportItems && supportItems.length > 0 ? (
                    <View className="gap-2">
                        {supportItems.map((item, index) => (
                            <Pressable
                                key={index}
                                onPress={() => handleItemPress(item.link)}
                                className={`rounded-xl border border-border px-3 py-3 flex-row items-center ${dark ? 'bg-card' : 'bg-white'
                                    }`}
                            >
                                {/* Icon/Image on Left */}
                                {item.image ? (
                                    <Image
                                        source={{ uri: MEDIA_URL + item.image }}
                                        className="w-10 h-10 rounded-lg mr-3"
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <View className={`w-10 h-10 rounded-lg mr-3 items-center justify-center ${dark ? 'bg-muted/20' : 'bg-muted/30'
                                        }`}>
                                        <FileQuestion size={20} color={colors.text} opacity={0.5} />
                                    </View>
                                )}

                                {/* Title in Middle */}
                                <View className="flex-1">
                                    <Text className="font-medium text-sm" numberOfLines={2}>
                                        {item.title}
                                    </Text>
                                </View>

                                {/* External Link Icon on Right */}
                                <View className="ml-2 p-1.5">
                                    <ExternalLink size={14} color={colors.primary} />
                                </View>
                            </Pressable>
                        ))}
                    </View>
                ) : (
                    <View className="items-center justify-center py-8">
                        <Text className="text-muted-foreground text-sm text-center">
                            No support items available
                        </Text>
                    </View>
                )}
            </BottomSheetScrollView>
        </BottomSheetModal>
    );
});

SupportSheet.displayName = 'SupportSheet';
