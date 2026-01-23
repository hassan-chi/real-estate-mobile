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
};

export function CitySelect({
    value,
    onValueChange,
    placeholder = 'Select a city',
    label = 'City',
    required = false,
}: CitySelectProps) {
    const { data: essentials } = useEssentials();

    const options = React.useMemo(() => {
        return essentials?.city.map((c) => ({ label: c.name, value: c.id })) || [];
    }, [essentials?.city]);

    return (
        <View className="gap-2">
            <BottomSheetSelect
                label={label}
                placeholder={placeholder}
                value={value}
                onSelect={(val) => onValueChange?.(Number(val))}
                data={options}
                required={required}
            />
        </View>
    );
}
