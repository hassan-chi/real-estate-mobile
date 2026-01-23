import * as React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { Text } from '@/components/ui/text';
import { CountrySelect } from './country-select';
import { ProvinceSelect } from './province-select';
import { CitySelect } from './city-select';

type EssentialsSelectProps = {
    onCountryChange?: (countryId: number) => void;
    onProvinceChange?: (provinceId: number) => void;
    onCityChange?: (cityId: number) => void;
    selectedCountry?: number;
    selectedProvince?: number;
    selectedCity?: number;
};

export function EssentialsSelect({
    onCountryChange,
    onProvinceChange,
    onCityChange,
    selectedCountry,
    selectedProvince,
    selectedCity,
}: EssentialsSelectProps) {
    const { isLoading, error } = useEssentials();

    if (isLoading) {
        return (
            <View className="flex-row items-center gap-4 p-4">
                <ActivityIndicator size="small" />
                <Text className="text-muted-foreground">Loading essentials...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View className="p-4">
                <Text className="text-destructive">Error loading essentials data</Text>
            </View>
        );
    }

    return (
        <View className="gap-4">
            <CountrySelect value={selectedCountry} onValueChange={onCountryChange} />
            <ProvinceSelect value={selectedProvince} onValueChange={onProvinceChange} />
            <CitySelect value={selectedCity} onValueChange={onCityChange} />
        </View>
    );
}
