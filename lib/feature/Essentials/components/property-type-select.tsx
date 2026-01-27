import * as React from 'react';
import { View } from 'react-native';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { BottomSheetSelect } from '@/components/ui/bottom-sheet-select';

type PropertyTypeSelectProps = {
    value?: string;
    onValueChange?: (propertyType: string) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
    error?: string;
};

const PropertyType = [
    {
        label: 'Apartment',
        value: 'apartment'
    },
    {
        label: 'House',
        value: 'house'
    },
    {
        label: 'Commercial',
        value: 'commercial'
    },
    {
        label: 'Land',
        value: 'land'
    }
]

export function PropertyTypeSelect({
    value,
    onValueChange,
    placeholder = 'Select property type',
    label = 'Property Type',
    required = false,
    error,
}: PropertyTypeSelectProps) {

    return (
        <View className="gap-2">
            <BottomSheetSelect
                label={label}
                placeholder={placeholder}
                value={value}
                onSelect={(val) => onValueChange?.(String(val))}
                data={PropertyType}
                required={required}
                error={error}
            />
        </View>
    );
}
