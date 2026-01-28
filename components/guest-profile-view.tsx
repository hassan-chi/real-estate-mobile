import React from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { Shield, Heart, MessageSquare, Briefcase } from 'lucide-react-native';
export function GuestProfileView() {
    const router = useRouter();
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    return (
        <SafeAreaView className="flex-1 bg-background" edges={{ top: "additive" }}>
            <ScrollView contentContainerClassName={"flex-1 px-6 justify-center"}>

                {/* Header Section */}
                <View className="items-center mb-10 mt-10">
                    <View className="w-24 h-24 bg-primary/10 rounded-full items-center justify-center mb-6">
                        <Shield size={48} className="text-primary" color={isDarkMode ? "#fff" : "#000"} />
                    </View>
                    <Text className="text-3xl font-bold text-center mb-2">Welcome to Real Estate</Text>
                    <Text className="text-center text-muted-foreground text-base px-4">
                        Sign in to manage your profile, saved properties, and messages key.
                    </Text>
                </View>

                {/* Benefits Grid */}
                <View className="gap-6 mb-2">
                    <BenefitItem
                        icon={Heart}
                        title="Save Favorites"
                        description="Keep track of properties you love"
                    />
                    <BenefitItem
                        icon={MessageSquare}
                        title="Contact Agents"
                        description="Message sellers and schedule visits"
                    />
                    <BenefitItem
                        icon={Briefcase}
                        title="List Properties"
                        description="Sell or rent your own properties"
                    />
                </View>

                {/* Actions */}
                <View className="gap-4 w-full mt-5 mb-8">
                    <Button
                        className="w-full h-12 shadow-md"
                        onPress={() => router.push('/auth/login')}
                    >
                        <Text className="text-lg font-semibold">Sign In</Text>
                    </Button>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function BenefitItem({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    return (
        <View className="flex-row items-center gap-4">
            <View className={cn(
                "w-12 h-12 rounded-xl items-center justify-center",
                isDarkMode ? "bg-muted/20" : "bg-muted/20"
            )}>
                <Icon size={24} color={isDarkMode ? "#fff" : "#000"} />
            </View>
            <View className="flex-1">
                <Text className="font-semibold text-lg">{title}</Text>
                <Text className="text-muted-foreground">{description}</Text>
            </View>
        </View>
    )
}
