import React, { forwardRef, useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import { useUniwind } from 'uniwind';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react-native';
import { cn } from '@/lib/utils';
import { ActivityIndicator } from 'react-native';

interface DeleteConfirmationSheetProps {
    title?: string;
    description?: string;
    onConfirm: () => void;
    onCancel?: () => void;
    isDeleting?: boolean;
}

export const DeleteConfirmationSheet = forwardRef<BottomSheetModal, DeleteConfirmationSheetProps>(
    ({ title = "Delete Item", description = "Are you sure you want to delete this item? This action cannot be undone.", onConfirm, onCancel, isDeleting }, ref) => {
        const { theme } = useUniwind();
        const isDarkMode = theme === 'dark';

        const snapPoints = useMemo(() => ['35%'], []);

        const renderBackdrop = useCallback(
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

        const handleCancel = () => {
            onCancel?.();
            // @ts-ignore
            ref?.current?.dismiss();
        };

        return (
            <BottomSheetModal
                ref={ref}
                index={0}
                snapPoints={snapPoints}
                backdropComponent={renderBackdrop}
                backgroundStyle={{
                    backgroundColor: isDarkMode ? '#171717' : '#ffffff',
                }}
                handleIndicatorStyle={{
                    backgroundColor: isDarkMode ? '#525252' : '#e5e5e5',
                }}
            >
                <BottomSheetView className="p-6 flex-1 items-center justify-center gap-6">
                    <View className="items-center gap-3">
                        <View className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/20 items-center justify-center">
                            <AlertTriangle size={28} className="text-destructive" color="#ef4444" />
                        </View>
                        <View className="items-center gap-1">
                            <Text className="text-xl font-bold text-center">{title}</Text>
                            <Text className="text-sm text-muted-foreground text-center px-4 leading-5">
                                {description}
                            </Text>
                        </View>
                    </View>

                    <View className="flex-row gap-3 w-full">
                        <Button
                            variant="outline"
                            className="flex-1"
                            onPress={handleCancel}
                            disabled={isDeleting}
                        >
                            <Text>Cancel</Text>
                        </Button>
                        <Button
                            variant="destructive"
                            className="flex-1"
                            onPress={onConfirm}
                            disabled={isDeleting}
                        >
                            {isDeleting ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text className="text-white font-bold">Delete</Text>
                            )}
                        </Button>
                    </View>
                </BottomSheetView>
            </BottomSheetModal>
        );
    }
);
