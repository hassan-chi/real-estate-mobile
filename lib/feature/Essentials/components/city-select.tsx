import * as React from 'react';
import { View } from 'react-native';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { BottomSheetSelect } from '@/components/ui/bottom-sheet-select';

type CitySelectProps = {
    value?: number;
    onValueChange?: (cityId: number) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
    regionId?: number;
    showRequired?: boolean;
    disabled?: boolean;
};

export function CitySelect({
    value,
    onValueChange,
    placeholder = 'Select a city',
    label = 'City',
    required = false,
    regionId,
    showRequired = false,
    disabled = false,
}: CitySelectProps) {
    const { data: essentials } = useEssentials();

    const options = React.useMemo(() => {
        let cities = essentials?.city || [];

        // Filter by region_id if provided
        if (regionId) {
            cities = cities.filter((c) => c.region_id === regionId);
        }

        return cities.map((c) => ({ label: c.name, value: c.id }));
    }, [essentials?.city, regionId]);

    return (
        <View className="gap-2">
            <BottomSheetSelect
                label={label}
                placeholder={placeholder}
                value={value}
                onSelect={(val) => onValueChange?.(Number(val))}
                data={options}
                required={required}
                disabled={disabled}
                showRequired={showRequired}
            />
        </View>
    );
}
