import {
    BottomSheetBackdrop,
    BottomSheetFlatList,
    BottomSheetModal,
} from '@gorhom/bottom-sheet';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    Keyboard,
    Platform,
    Pressable,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { ChevronDown, Check, Search } from 'lucide-react-native';
import { cn } from '@/lib/utils';
import { useUniwind } from 'uniwind';

type Choice = string | { text: string; key: string | number; label?: string; value?: string | number };

// Helper to normalize choice structure
const normalizeChoice = (choice: any) => {
    if (typeof choice === 'string') return { text: choice, key: choice };
    // Handle both {text, key} and {label, value} formats
    return {
        text: choice.text || choice.label,
        key: choice.key || choice.value
    };
};

interface ModalDropDownProps {
    data?: any[]; // Backward compatibility
    choices?: any[]; // New prop name
    placeholder?: string;
    label?: string;
    hint?: string;
    error?: string;
    warning?: string;
    required?: boolean;
    value?: string | number;
    onSelect?: (value: any) => void; // Backward compatibility
    onChange?: (value: string) => void; // New prop name
    borderOptional?: string;
    addAllOption?: boolean;
    showRequired?: boolean;
}

export function BottomSheetSelect(props: ModalDropDownProps) {
    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    const [searchText, setSearchText] = useState('');
    const { theme } = useUniwind();

    // Handle prop compatibility
    const items = props.choices || props.data || [];
    const handleChange = props.onChange || props.onSelect;

    // Dynamic snap points
    const snapPoints = useMemo(() => ['50%', '90%'], []);

    // Process choices to add 'all' option if needed
    const choices = [...items];
    if (props.addAllOption) {
        // Check if 'all' exists (checking both string and object formats)
        const hasAll = choices.some((choice) => {
            const c = normalizeChoice(choice);
            return c.key === 'all';
        });
        if (!hasAll) {
            choices.unshift({ text: 'All', key: 'all' });
        }
    }

    // Helper functions to extract text and value from choice
    const getChoiceText = (choice: any): string => {
        return normalizeChoice(choice).text;
    };

    const getChoiceValue = (choice: any): string | number => {
        return normalizeChoice(choice).key;
    };

    // Find display text for current value
    const getDisplayText = (): string => {
        if (props.value === undefined || props.value === null || props.value === '')
            return props.placeholder || 'Select option';

        const matchingChoice = choices.find((choice) => {
            const choiceValue = getChoiceValue(choice);
            // Compare as strings to handle type coercion
            return String(choiceValue) === String(props.value);
        });

        return matchingChoice ? getChoiceText(matchingChoice) : String(props.value);
    };

    const handleSheetChanges = useCallback((index: number) => {
        // Sheet change handler
    }, []);

    const isDarkMode = theme === 'dark';

    return (
        <>
            <View>
                {props.label && (
                    <Text
                        className={cn(
                            "mb-2 text-sm font-medium text-left",
                            props.error ? 'text-destructive' : 'text-foreground'
                        )}
                    >
                        {props.label}
                        {props.required && props.showRequired !== false && (
                            <Text className="text-foreground"> *</Text>
                        )}
                        {!props.required && props.showRequired !== false && (
                            <Text className="text-muted-foreground text-xs">
                                {' '}
                                (Optional)
                            </Text>
                        )}
                    </Text>
                )}
                <TouchableOpacity
                    onPress={() => bottomSheetRef.current?.present()}
                    className={cn(
                        "flex-row items-center justify-between rounded-md border px-3 py-2.5",
                        props.error
                            ? 'border-destructive bg-destructive/5'
                            : 'border-input bg-background',
                        (props.value === undefined || props.value === null || props.value === '') && !props.placeholder
                            ? 'opacity-50'
                            : ''
                    )}
                >
                    <Text
                        className={cn(
                            "flex-1 text-sm text-left px-1",
                            (props.value === undefined || props.value === null || props.value === '')
                                ? 'text-muted-foreground'
                                : 'text-foreground'
                        )}
                    >
                        {getDisplayText()}
                    </Text>

                    <View>
                        <ChevronDown color={props.error ? '#ef4444' : (isDarkMode ? '#a3a3a3' : '#6b7280')} size={16} />
                    </View>
                </TouchableOpacity>
                {props.hint && (
                    <Text
                        className="mt-1.5 text-xs text-muted-foreground"
                    >
                        {props.hint}
                    </Text>
                )}

                {props.error && (
                    <Text className="text-destructive text-sm mt-1.5">
                        {props.error}
                    </Text>
                )}
            </View>
            <BottomSheetModal
                backgroundStyle={{
                    backgroundColor: isDarkMode ? '#171717' : '#ffffff',
                }}
                handleIndicatorStyle={{
                    backgroundColor: isDarkMode ? '#525252' : '#e5e5e5',
                }}
                ref={bottomSheetRef}
                index={1}
                snapPoints={snapPoints}
                onChange={handleSheetChanges}
                backdropComponent={(props) => (
                    <BottomSheetBackdrop {...props} pressBehavior="close" opacity={0.8} />
                )}
            >
                {/* Header */}
                <View className="border-b border-border px-5 py-4">
                    <Text className="text-center font-semibold text-lg">
                        {props.placeholder || props.label || 'Select Option'}
                    </Text>
                </View>

                {/* Search Bar */}
                <View className="px-4 py-3">
                    <View
                        className={cn(
                            "flex-row items-center gap-3 rounded-md border px-3 py-2",
                            isDarkMode ? "bg-muted/20 border-border" : "bg-muted/10 border-input"
                        )}
                    >
                        <Search color={isDarkMode ? "#a3a3a3" : "#9ca3af"} size={18} />
                        <TextInput
                            placeholder="Search..."
                            className={cn(
                                "flex-1 text-base p-0 h-6 leading-none",
                                isDarkMode ? "text-foreground placeholder:text-muted-foreground" : "text-foreground placeholder:text-muted-foreground"
                            )}
                            value={searchText}
                            onChangeText={setSearchText}
                            placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                            textAlignVertical="center"
                        />
                    </View>
                </View>

                {/* List */}
                <BottomSheetFlatList
                    contentContainerStyle={{
                        paddingHorizontal: 16,
                        paddingBottom: 24,
                    }}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item: any, index: number) => {
                        const val = getChoiceValue(item);
                        return typeof val === 'string' ? val : String(index);
                    }}
                    data={choices.filter((choice) => {
                        const text = getChoiceText(choice);
                        return text.toLowerCase().includes(searchText.toLowerCase());
                    })}
                    renderItem={({ item }: { item: any }) => {
                        const text = getChoiceText(item);
                        const value = getChoiceValue(item);
                        // Compare as strings to handle type coercion
                        const isSelected = String(value) === String(props.value);

                        return (
                            <Pressable
                                className={cn(
                                    "flex-row items-center justify-between rounded-md px-4 py-3.5 my-0.5",
                                    isSelected ? "bg-primary/10" : "transparent"
                                )}
                                onPress={() => {
                                    if (String(value) === 'all') {
                                        handleChange?.('all');
                                    } else {
                                        handleChange?.(value as string);
                                    }
                                    bottomSheetRef.current?.dismiss();
                                }}
                            >
                                <Text
                                    className={cn(
                                        "flex-1 text-left text-base font-medium",
                                        isSelected ? "text-primary" : "text-foreground"
                                    )}
                                >
                                    {text}
                                </Text>
                                {isSelected && <Check size={18} className="text-primary" />}
                            </Pressable>
                        );
                    }}
                    ListEmptyComponent={
                        <View className="items-center py-8">
                            <Text className="text-center text-muted-foreground">
                                No results found
                            </Text>
                        </View>
                    }
                />
            </BottomSheetModal>
        </>
    );
}
