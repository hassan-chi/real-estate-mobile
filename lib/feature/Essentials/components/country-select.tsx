import * as React from 'react';
import { View } from 'react-native';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { BottomSheetSelect } from '@/components/ui/bottom-sheet-select';

type CountrySelectProps = {
    value?: number;
    onValueChange?: (countryId: number) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
};

export function CountrySelect({
    value,
    onValueChange,
    placeholder = 'Select a country',
    label = 'Country',
    required = false,
}: CountrySelectProps) {
    const { data: essentials } = useEssentials();

    const options = React.useMemo(() => {
        return essentials?.country.map((c) => ({ label: c.name, value: c.id })) || [];
    }, [essentials?.country]);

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
