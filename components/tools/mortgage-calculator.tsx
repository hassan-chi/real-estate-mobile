import React, { useState } from 'react';
import { View, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { Calculator } from 'lucide-react-native';
import { useMortgageCalculator } from '@/lib/feature/Tools/hooks';
import { Toast } from 'toastify-react-native';

interface MortgageCalculatorProps {
    propertyPrice: number;
    currency: string;
}

export function MortgageCalculator({ propertyPrice, currency }: MortgageCalculatorProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const [downPayment, setDownPayment] = useState(String(propertyPrice * 0.2)); // Default 20%
    const [interestRate, setInterestRate] = useState('3.5'); // Default 3.5%
    const [loanTerm, setLoanTerm] = useState('30'); // Default 30 years
    const [result, setResult] = useState<{ monthly: number; total: number; interest: number } | null>(null);

    const { mutate: calculate, isPending } = useMortgageCalculator();

    const handleCalculate = () => {
        const dp = parseFloat(downPayment) || 0;
        const ir = parseFloat(interestRate) || 0;
        const term = parseFloat(loanTerm) || 0;

        if (term === 0) {
            Toast.error('Loan term must be greater than 0');
            return;
        }

        calculate({
            property_price: propertyPrice,
            down_payment: dp,
            interest_rate: ir,
            loan_term_years: term,
        }, {
            onSuccess: (data) => {
                setResult({
                    monthly: data.monthly_payment,
                    total: data.total_payment,
                    interest: data.total_interest,
                });
            },
            onError: () => {
                Toast.error('Failed to calculate mortgage');
            }
        });
    };

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency === 'IQD' ? 'IQD' : 'USD', // Fallback, improve later
            maximumFractionDigits: 0,
        }).format(val);
    };

    return (
        <View className="p-4 bg-muted/10 rounded-xl border border-border">
            <View className="flex-row items-center gap-2 mb-4">
                <Calculator size={20} color={isDarkMode ? '#fff' : '#000'} />
                <Text className="text-lg font-bold">Mortgage Calculator</Text>
            </View>

            <View className="gap-4">
                <View className="flex-row gap-4">
                    <View className="flex-1 gap-2">
                        <Text className="text-xs font-medium text-muted-foreground">Down Payment</Text>
                        <TextInput
                            value={downPayment}
                            onChangeText={setDownPayment}
                            keyboardType="numeric"
                            className={cn(
                                "h-10 rounded-md border border-input px-3 bg-background",
                                isDarkMode ? "text-foreground" : "text-foreground"
                            )}
                        />
                    </View>
                    <View className="flex-1 gap-2">
                        <Text className="text-xs font-medium text-muted-foreground">Interest Rate (%)</Text>
                        <TextInput
                            value={interestRate}
                            onChangeText={setInterestRate}
                            keyboardType="numeric"
                            className={cn(
                                "h-10 rounded-md border border-input px-3 bg-background",
                                isDarkMode ? "text-foreground" : "text-foreground"
                            )}
                        />
                    </View>
                </View>

                <View className="flex-row gap-4">
                    <View className="flex-1 gap-2">
                        <Text className="text-xs font-medium text-muted-foreground">Loan Term (Years)</Text>
                        <TextInput
                            value={loanTerm}
                            onChangeText={setLoanTerm}
                            keyboardType="numeric"
                            className={cn(
                                "h-10 rounded-md border border-input px-3 bg-background",
                                isDarkMode ? "text-foreground" : "text-foreground"
                            )}
                        />
                    </View>
                    <View className="flex-1 justify-end">
                        <TouchableOpacity
                            onPress={handleCalculate}
                            disabled={isPending}
                            className="h-10 bg-primary rounded-md items-center justify-center"
                        >
                            {isPending ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Text className="text-primary-foreground font-semibold">Calculate</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                {result && (
                    <View className="mt-4 p-4 bg-background rounded-lg border border-border">
                        <View className="flex-row justify-between items-center mb-2">
                            <Text className="text-sm font-medium text-muted-foreground">Monthly Payment</Text>
                            <Text className="text-xl font-bold text-primary">
                                {formatCurrency(result.monthly)}
                            </Text>
                        </View>
                        <View className="w-full h-px bg-border my-2" />
                        <View className="gap-1">
                            <View className="flex-row justify-between">
                                <Text className="text-xs text-muted-foreground">Total Payment</Text>
                                <Text className="text-xs font-medium">{formatCurrency(result.total)}</Text>
                            </View>
                            <View className="flex-row justify-between">
                                <Text className="text-xs text-muted-foreground">Total Interest</Text>
                                <Text className="text-xs font-medium">{formatCurrency(result.interest)}</Text>
                            </View>
                        </View>
                    </View>
                )}
            </View>
        </View>
    );
}
