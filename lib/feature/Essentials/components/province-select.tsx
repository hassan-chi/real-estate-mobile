import * as React from 'react';
import { View } from 'react-native';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { BottomSheetSelect } from '@/components/ui/bottom-sheet-select';

type ProvinceSelectProps = {
    value?: number;
    onValueChange?: (provinceId: number) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
    showRequired?: boolean;
};

export function ProvinceSelect({
    value,
    onValueChange,
    placeholder = 'Select a province',
    label = 'Province',
    required = false,
    showRequired = false,
}: ProvinceSelectProps) {
    const { data: essentials } = useEssentials();

    const options = React.useMemo(() => {
        return essentials?.province.map((p) => ({ label: p.name, value: p.id })) || [];
    }, [essentials?.province]);

    return (
        <View className="gap-2">
            <BottomSheetSelect
                label={label}
                placeholder={placeholder}
                value={value}
                onSelect={(val) => onValueChange?.(Number(val))}
                data={options}
                required={required}
                showRequired={showRequired}
            />
        </View>
    );
}
