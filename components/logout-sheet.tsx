import { useRef, useMemo, forwardRef, useImperativeHandle } from 'react';
import { View, StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useTheme } from '@react-navigation/native';
import { LogOut, TriangleAlert } from 'lucide-react-native';
import { Portal } from '@rn-primitives/portal';

interface LogoutSheetProps {
    onConfirm: () => void;
    onCancel?: () => void;
}

export interface LogoutSheetRef {
    present: () => void;
    dismiss: () => void;
}

export const LogoutSheet = forwardRef<LogoutSheetRef, LogoutSheetProps>(
    ({ onConfirm, onCancel }, ref) => {
        const bottomSheetRef = useRef<BottomSheet>(null);
        const snapPoints = useMemo(() => ['35%'], []);
        const { colors, dark } = useTheme();

        useImperativeHandle(ref, () => ({
            present: () => {
                bottomSheetRef.current?.expand();
            },
            dismiss: () => {
                bottomSheetRef.current?.close();
            },
        }));

        const handleConfirm = () => {
            onConfirm();
            bottomSheetRef.current?.close();
        };

        const handleCancel = () => {
            onCancel?.();
            bottomSheetRef.current?.close();
        };

        return (
            <Portal name="logout-sheet">
                <BottomSheet
                    ref={bottomSheetRef}
                    index={-1}
                    snapPoints={snapPoints}
                    enablePanDownToClose
                    backgroundStyle={{ backgroundColor: colors.card }}
                    handleIndicatorStyle={{ backgroundColor: colors.border }}
                    backdropComponent={(props) => (
                        <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.5} />
                    )}
                >
                    <BottomSheetView style={styles.contentContainer}>
                        <View className="items-center justify-center mb-6 gap-4">
                            <View className="bg-destructive/10 p-4 rounded-full">
                                <TriangleAlert size={32} color={colors.notification} />
                            </View>
                            <View className="items-center gap-1">
                                <Text className="text-xl font-bold text-center">Log Out?</Text>
                                <Text className="text-muted-foreground text-center">
                                    Are you sure you want to log out? You'll need to login again to access your account.
                                </Text>
                            </View>
                        </View>

                        <View className="gap-3 w-full">
                            <Button
                                variant="destructive"
                                className="w-full"
                                onPress={handleConfirm}
                            >
                                <LogOut size={18} color="white" className="mr-2" />
                                <Text>Log Out</Text>
                            </Button>

                            <Button
                                variant="outline"
                                className="w-full"
                                onPress={handleCancel}
                            >
                                <Text>Cancel</Text>
                            </Button>
                        </View>
                    </BottomSheetView>
                </BottomSheet>
            </Portal>
        );
    }
);

const styles = StyleSheet.create({
    contentContainer: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 12,
    },
});
