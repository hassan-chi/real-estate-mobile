import * as React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react-native';
import { cn } from '@/lib/utils';
import { useUniwind } from 'uniwind';

interface StepNavigationProps {
    currentStep: number;
    totalSteps: number;
    onNext: () => void;
    onPrevious: () => void;
    onSubmit?: () => void;
    isNextDisabled?: boolean;
    isSubmitting?: boolean;
    nextLabel?: string;
    submitLabel?: string;
}

export function StepNavigation({
    currentStep,
    totalSteps,
    onNext,
    onPrevious,
    onSubmit,
    isNextDisabled = false,
    isSubmitting = false,
    nextLabel = 'Next',
    submitLabel = 'Submit',
}: StepNavigationProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const isFirstStep = currentStep === 1;
    const isLastStep = currentStep === totalSteps;

    return (
        <View className="flex-row gap-3 pt-4 border-t border-border mt-auto">
            {/* Previous Button */}
            <Button
                variant="outline"
                onPress={onPrevious}
                disabled={isFirstStep || isSubmitting}
                className={cn("flex-1", isFirstStep && "opacity-0")}
            >
                <ChevronLeft size={18} color={isDarkMode ? '#ffffff' : '#000000'} />
                <Text>Previous</Text>
            </Button>

            {/* Next/Submit Button */}
            {isLastStep ? (
                <Button
                    onPress={onSubmit}
                    disabled={isNextDisabled || isSubmitting}
                    className="flex-1"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 size={18} color={isDarkMode ? '#0a0a0a' : '#ffffff'} className="animate-spin" />
                            <Text>Submitting...</Text>
                        </>
                    ) : (
                        <Text>{submitLabel}</Text>
                    )}
                </Button>
            ) : (
                <Button
                    onPress={onNext}
                    disabled={isNextDisabled || isSubmitting}
                    className="flex-1"
                >
                    <Text>{nextLabel}</Text>
                    <ChevronRight size={18} color={isDarkMode ? '#0a0a0a' : '#ffffff'} />
                </Button>
            )}
        </View>
    );
}
