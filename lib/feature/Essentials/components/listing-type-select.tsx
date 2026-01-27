import * as React from 'react';
import { View } from 'react-native';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { BottomSheetSelect } from '@/components/ui/bottom-sheet-select';

type ListingTypeSelectProps = {
    value?: string;
    onValueChange?: (listingType: string) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
    error?: string;
};

const ListingType = [
    {
        label: 'For Sale',
        value: 'sale'
    },
    {
        label: 'For Rent',
        value: 'rent'
    }
]

export function ListingTypeSelect({
    value,
    onValueChange,
    placeholder = 'Select listing type',
    label = 'Listing Type',
    required = false,
    error,
}: ListingTypeSelectProps) {


    return (
        <View className="gap-2">
            <BottomSheetSelect
                label={label}
                placeholder={placeholder}
                value={value}
                onSelect={(val) => onValueChange?.(String(val))}
                data={ListingType}
                required={required}
                error={error}
            />
        </View>
    );
}
