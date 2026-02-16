import * as React from 'react';
import { View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Toast } from 'toastify-react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { StepIndicator } from './step-indicator';
import { StepNavigation } from './step-navigation';
import { BasicInfoStep } from './steps/basic-info-step';
import { PricingStep } from './steps/pricing-step';
import { LocationStep } from './steps/location-step';
import { DetailsStep } from './steps/details-step';
import { MapLocationStep } from './steps/map-location-step';
import { ImagesStep } from './steps/images-step';
import { useCreateProperty } from '@/lib/feature/Property/hooks/use-create-property';
import {
    createPropertySchema,
    basicInfoSchema,
    pricingSchema,
    locationSchema,
    detailsSchema,
    mapLocationSchema,
    imagesSchema,
    type PropertyFormData,
} from '@/lib/feature/Property/types/property';

const TOTAL_STEPS = 6;

const STEP_LABELS = ['Info', 'Location', 'Details', 'Price', 'Map', 'Images'];

// Schema for each step
const STEP_SCHEMAS = [
    basicInfoSchema,
    locationSchema,
    detailsSchema,
    pricingSchema,
    mapLocationSchema,
    imagesSchema,
];

export function CreatePropertyWizard() {
    const router = useRouter();
    const createProperty = useCreateProperty();
    const [currentStep, setCurrentStep] = React.useState(1);

    const form = useForm<PropertyFormData>({
        resolver: zodResolver(createPropertySchema),
        defaultValues: {
            title: '',
            description: '',
            property_type: '',
            listing_type: '',
            price: 0,
            currency_id: 0,
            province_id: 0,
            city_id: 0,
            bedrooms: 0,
            bathrooms: 0,
            area: 0,
            restrooms: 0,
            balconies: 0,
            furnished: false,
            amenity_ids: [],
            latitude: 0,
            longitude: 0,
            images: [],
        },
        mode: 'onChange',
    });

    // Validate current step before proceeding
    const validateCurrentStep = async (): Promise<boolean> => {
        const currentSchema = STEP_SCHEMAS[currentStep - 1];
        const values = form.getValues();

        try {
            // Get only the fields for current step
            const fieldsToValidate = Object.keys(currentSchema.shape);
            const stepValues: Record<string, any> = {};
            fieldsToValidate.forEach((field) => {
                stepValues[field] = values[field as keyof PropertyFormData];
            });

            await currentSchema.parseAsync(stepValues);
            return true;
        } catch (error: any) {
            // Trigger validation errors
            const fieldsToValidate = Object.keys(currentSchema.shape);
            await form.trigger(fieldsToValidate as any);
            return false;
        }
    };

    const handleNext = async () => {
        const isValid = await validateCurrentStep();
        if (isValid && currentStep < TOTAL_STEPS) {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const handleSubmit = async () => {
        // First validate current step
        const isCurrentStepValid = await validateCurrentStep();
        if (!isCurrentStepValid) return;

        // Then validate entire form
        const values = form.getValues();

        try {
            await createPropertySchema.parseAsync(values);
        } catch (error: any) {
            // Show first validation error
            const firstError = error?.errors?.[0]?.message || 'Please fill in all required fields';
            Toast.error(firstError);
            return;
        }

        // Extra safety check for required fields
        if (!values.currency_id || values.currency_id <= 0) {
            Toast.error('Please select a currency');
            return;
        }

        createProperty.mutate(values, {
            onSuccess: () => {
                Toast.success('Property created successfully!');
                router.replace('/');
            },
            onError: (error: any) => {
                Toast.error(error?.data?.message || 'Failed to create property');
            },
        });
    };

    // Render current step
    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <BasicInfoStep form={form} />;
            case 2:
                return <LocationStep form={form} />;
            case 3:
                return <DetailsStep form={form} />;
            case 4:
                return <PricingStep form={form} />;
            case 5:
                return (
                    <MapLocationStep
                        form={form}
                        onNext={handleNext}
                        onPrev={handlePrevious}
                    />
                );
            case 6:
                return <ImagesStep form={form} />;
            default:
                return null;
        }
    };

    // For map step, don't show the navigation footer (it has its own)
    const showNavigation = currentStep !== 5;

    return (
        <View className="flex-1 bg-background">
            {/* Step Indicator */}
            <View className="px-4 pt-2">
                <StepIndicator
                    currentStep={currentStep}
                    totalSteps={TOTAL_STEPS}
                />
            </View>

            {/* Step Title */}
            <View className="px-4 pb-4">
                <Text className="text-xl font-semibold">{STEP_LABELS[currentStep - 1]}</Text>
            </View>

            {/* Step Content */}
            <View className="flex-1 px-4">
                {renderStep()}
            </View>

            {/* Navigation */}
            {showNavigation && (
                <View className="px-4 pb-6">
                    <StepNavigation
                        currentStep={currentStep}
                        totalSteps={TOTAL_STEPS}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                        onSubmit={handleSubmit}
                        isSubmitting={createProperty.isPending}
                        submitLabel="Create Property"
                    />
                </View>
            )}
        </View>
    );
}
