import * as React from 'react';
import { View } from 'react-native';
import { UseFormReturn } from 'react-hook-form';
import LocationPicker from '@/lib/shared/componenets/map';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';

interface MapLocationStepProps {
    form: UseFormReturn<PropertyFormData>;
    onNext: () => void;
    onPrev: () => void;
}

export function MapLocationStep({ form, onNext, onPrev }: MapLocationStepProps) {
    const { setValue } = form;

    const handleConfirm = React.useCallback((location: { latitude: number; longitude: number }) => {
        setValue('latitude', location.latitude);
        setValue('longitude', location.longitude);
        onNext();
    }, [setValue, onNext]);

    return (
        <View className="flex-1">
            <LocationPicker
                onConfirm={handleConfirm}
                onPrev={onPrev}
            />
        </View>
    );
}
