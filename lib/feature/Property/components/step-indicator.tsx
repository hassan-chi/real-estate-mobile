import * as React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react-native';
import { useUniwind } from 'uniwind';

interface StepIndicatorProps {
    currentStep: number;
    totalSteps: number;
    labels?: string[];
}

export function StepIndicator({ currentStep, totalSteps, labels }: StepIndicatorProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    return (
        <View className="flex-row items-center justify-center py-4">
            {Array.from({ length: totalSteps }, (_, index) => {
                const stepNumber = index + 1;
                const isCompleted = stepNumber < currentStep;
                const isCurrent = stepNumber === currentStep;
                const isLast = stepNumber === totalSteps;

                return (
                    <React.Fragment key={stepNumber}>
                        {/* Step Circle */}
                        <View className="items-center">
                            <View
                                className={cn(
                                    "w-8 h-8 rounded-full items-center justify-center border-2",
                                    isCompleted && "bg-primary border-primary",
                                    isCurrent && "border-primary bg-primary/10",
                                    !isCompleted && !isCurrent && "border-border bg-card"
                                )}
                            >
                                {isCompleted ? (
                                    <Check size={16} color={isDarkMode ? '#0a0a0a' : '#ffffff'} />
                                ) : (
                                    <Text
                                        className={cn(
                                            "text-sm font-semibold",
                                            isCurrent ? "text-primary" : "text-muted-foreground"
                                        )}
                                    >
                                        {stepNumber}
                                    </Text>
                                )}
                            </View>
                            {labels?.[index] && (
                                <Text
                                    className={cn(
                                        "text-xs mt-1 absolute top-10 w-16 text-center",
                                        isCurrent ? "text-primary font-medium" : "text-muted-foreground"
                                    )}
                                    numberOfLines={1}
                                >
                                    {labels[index]}
                                </Text>
                            )}
                        </View>

                        {/* Connector Line */}
                        {!isLast && (
                            <View
                                className={cn(
                                    "h-0.5 flex-1 mx-2",
                                    isCompleted ? "bg-primary" : "bg-border"
                                )}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </View>
    );
}
