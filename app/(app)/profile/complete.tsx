import React from 'react';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { CompleteProfileForm } from '@/components/complete-profile-form';
import { SafeAreaView } from '@/components/ui/safe-area-view';

export default function CompleteProfileScreen() {
    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1">
                {/* Header */}
                <View className="px-6 py-4  border-border">
                    <Text variant="h2" className="text-center">
                        Complete Your Profile
                    </Text>
                    <Text className="text-muted-foreground text-center mt-2">
                        Please fill in your details to continue
                    </Text>
                </View>

                {/* Form */}
                <CompleteProfileForm />
            </View>
        </SafeAreaView>
    );
}
