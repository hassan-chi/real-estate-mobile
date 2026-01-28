import * as React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useDebounce } from '@uidotdev/usehooks';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';

interface SearchInputProps {
    onValueChange: (value: string) => void;
    placeholder?: string;
    debounceMs?: number;
    className?: string;
    autoFocus?: boolean;
    defaultValue?: string;
}

export function SearchInput({
    onValueChange,
    placeholder = 'Search...',
    debounceMs = 500,
    className,
    autoFocus = false,
    defaultValue = '',
}: SearchInputProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    // Internal state for the input value
    const [inputValue, setInputValue] = React.useState(defaultValue);

    // Debounce the value
    const debouncedValue = useDebounce(inputValue, debounceMs);

    // Call onValueChange when debounced value changes
    React.useEffect(() => {
        onValueChange(debouncedValue);
    }, [debouncedValue, onValueChange]);

    const handleClear = () => {
        setInputValue('');
    };

    return (
        <View
            className={cn(
                "flex-row items-center bg-muted/20 rounded-xl px-4 py-3 gap-3 border border-border",
                className
            )}
        >
            <Search size={20} color={isDarkMode ? '#a3a3a3' : '#6b7280'} />
            <TextInput
                value={inputValue}
                onChangeText={setInputValue}
                placeholder={placeholder}
                placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                className={"flex-1 text-foreground text-base"}
                autoFocus={autoFocus}
                returnKeyType="search"
            />
            {inputValue.length > 0 && (
                <TouchableOpacity onPress={handleClear}>
                    <X size={18} color={isDarkMode ? '#a3a3a3' : '#6b7280'} />
                </TouchableOpacity>
            )}
        </View>
    );
}

