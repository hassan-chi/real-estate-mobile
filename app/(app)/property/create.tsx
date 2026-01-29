import * as React from 'react';
import { Stack } from 'expo-router';
import { CreatePropertyWizard } from '@/lib/feature/Property/components/create-property-wizard';
import { SafeAreaView } from '@/components/ui/safe-area-view';

export default function CreatePropertyScreen() {
    return (
        <>
            <Stack.Screen
                options={{
                    title: 'Create Property',
                    headerShown: true,
                    headerBackTitle: 'Back',
                }}
            />
            <SafeAreaView className="flex-1 bg-background" edges={['bottom']}>
                <CreatePropertyWizard />
            </SafeAreaView>
        </>
    );
}
