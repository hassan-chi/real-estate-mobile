import * as React from 'react';
import { View } from 'react-native';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { BottomSheetSelect } from '@/components/ui/bottom-sheet-select';

type CurrencySelectProps = {
    value?: number;
    onValueChange?: (currencyId: number) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
    error?: string;
};

export function CurrencySelect({
    value,
    onValueChange,
    placeholder = 'Select a currency',
    label = 'Currency',
    required = false,
    error,
}: CurrencySelectProps) {
    const { data: essentials } = useEssentials();


    const options = React.useMemo(() => {
        return essentials?.currency?.map((c) => ({ label: `${c.name} (${c.code})`, value: c.id })) || [];
    }, [essentials?.currency]);

    console.log(essentials?.currency);


    return (
        <View className="gap-2">
            <BottomSheetSelect
                label={label}
                placeholder={placeholder}
                value={value}
                onSelect={(val) => onValueChange?.(Number(val))}
                data={options}
                required={required}
                error={error}
            />
        </View>
    );
}
