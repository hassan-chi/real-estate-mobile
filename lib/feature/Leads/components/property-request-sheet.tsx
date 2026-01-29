import React, { forwardRef, useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
    BottomSheetModal,
    BottomSheetBackdrop,
    BottomSheetView,
    BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import { useUniwind } from 'uniwind';
import { Phone, DollarSign, Info } from 'lucide-react-native';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useCreateLead } from '../hooks/use-create-lead';
import { ActivityIndicator } from 'react-native';
import { LeadRequestType } from '@/lib/feature/Leads/types/lead';
import { useRequestCheck } from '@/lib/shared/hooks/use-request-check';
import { Toast } from 'toastify-react-native';

interface PropertyRequestSheetProps {
    propertyId: number;
    listingType: string;
    propertyTitle: string;
}

export const PropertyRequestSheet = forwardRef<BottomSheetModal, PropertyRequestSheetProps>(
    ({ propertyId, listingType, propertyTitle }, ref) => {
        const { theme } = useUniwind();
        const isDarkMode = theme === 'dark';
        const [requestType, setRequestType] = useState<LeadRequestType>('details');
        const [message, setMessage] = useState('');

        const leadMutation = useCreateLead();

        const snapPoints = useMemo(() => ['60%', '85%'], []);

        const isRent = listingType === 'rent';
        const transactionType: LeadRequestType = isRent ? 'rent' : 'purchase';

        // Default messages mapping
        const defaultMessages: Record<LeadRequestType, string> = {
            call: `I am interested in ${propertyTitle} and would like to schedule a call.`,
            details: `I would like to receive more details about ${propertyTitle}.`,
            rent: `I am interested in renting ${propertyTitle}. Please contact me.`,
            purchase: `I am interested in purchasing ${propertyTitle}. Please contact me.`,
        };

        useEffect(() => {
            setMessage(defaultMessages[requestType]);
        }, [requestType, propertyTitle]);

        const handleSubmit = () => {
            leadMutation.mutate(
                {
                    property_id: propertyId,
                    request_type: requestType,
                    message: message,
                },
            );
        };

        const renderBackdrop = useCallback(
            (props: any) => (
                <BottomSheetBackdrop
                    {...props}
                    disappearsOnIndex={-1}
                    appearsOnIndex={0}
                    pressBehavior="close"
                />
            ),
            []
        );

        useRequestCheck({
            service: leadMutation,
            extraCallableOnSuccess: () => {
                Toast.success('Request sent successfully');
                // @ts-ignore
                ref?.current?.dismiss();
            },
            extraCallableOnError: () => {
                Toast.error('Something went wrong');
            }
        });

        const RequestTypeButton = ({
            type,
            label,
            icon: Icon,
        }: {
            type: LeadRequestType;
            label: string;
            icon: any;
        }) => {
            const isSelected = requestType === type;
            return (
                <TouchableOpacity
                    onPress={() => setRequestType(type)}
                    className={cn(
                        'flex-1 items-center justify-center gap-2 rounded-lg border p-3',
                        isSelected
                            ? 'bg-primary/10 border-primary'
                            : isDarkMode
                                ? 'bg-muted/10 border-border'
                                : 'border-gray-200 bg-gray-50'
                    )}>
                    <Icon
                        size={20}
                        color={isSelected ? (isDarkMode ? '#fff' : '#000') : isDarkMode ? '#a3a3a3' : '#6b7280'}
                        className={isSelected ? 'text-primary' : 'text-muted-foreground'}
                    />
                    <Text
                        className={cn(
                            'text-xs font-medium',
                            isSelected ? 'text-primary' : 'text-muted-foreground'
                        )}>
                        {label}
                    </Text>
                </TouchableOpacity>
            );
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
                android_keyboardInputMode="adjustResize">
                <BottomSheetView className="flex-1 gap-6 p-5">
                    <View>
                        <Text className="text-foreground mb-1 text-center text-xl font-bold">
                            Contact Agent
                        </Text>
                        <Text className="text-muted-foreground text-center text-sm">
                            Select how you would like to proceed
                        </Text>
                    </View>

                    <View className="flex-row gap-3">
                        <RequestTypeButton type="call" label="Call" icon={Phone} />
                        <RequestTypeButton type="details" label="Details" icon={Info} />
                        <RequestTypeButton
                            type={transactionType}
                            label={isRent ? 'Rent' : 'Buy'}
                            icon={DollarSign}
                        />
                    </View>

                    <View className="flex-1 gap-2">
                        <Text className="text-foreground ml-1 font-medium">Message</Text>
                        <BottomSheetTextInput
                            multiline
                            placeholder="Write your message..."
                            className={cn(
                                'flex-1 rounded-xl border p-4 text-base leading-5',
                                isDarkMode
                                    ? 'bg-muted/10 border-border text-foreground'
                                    : 'text-foreground border-gray-200 bg-gray-50'
                            )}
                            textAlignVertical="top"
                            value={message}
                            onChangeText={setMessage}
                            style={{ minHeight: 120 }}
                            placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                        />
                    </View>

                    <Button className="w-full" size="lg" onPress={handleSubmit} disabled={leadMutation.isPending}>
                        {leadMutation.isPending ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text className="text-primary-foreground font-bold">Send Request</Text>
                        )}
                    </Button>
                    <View className="h-4" />
                </BottomSheetView>
            </BottomSheetModal>
        );
    }
);
