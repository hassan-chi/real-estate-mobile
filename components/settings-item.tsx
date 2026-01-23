import { View, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { ChevronRight, LucideIcon } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import { Switch } from 'react-native';

interface SettingsItemProps {
    icon: LucideIcon;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    isDestructive?: boolean;
    hasSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (value: boolean) => void;
    rightElement?: React.ReactNode;
}

export function SettingsItem({
    icon: Icon,
    title,
    subtitle,
    onPress,
    isDestructive,
    hasSwitch,
    switchValue,
    onSwitchChange,
    rightElement
}: SettingsItemProps) {
    const { colors } = useTheme();

    const content = (
        <View className="flex-row items-center py-3.5 px-4 bg-card active:bg-secondary/50 border-b border-border/50 first:rounded-t-xl last:rounded-b-xl last:border-0">
            <View className={`p-2 rounded-full ${isDestructive ? 'bg-destructive/10' : 'bg-primary/5'} mr-3`}>
                <Icon size={20} color={isDestructive ? colors.notification : colors.primary} />
            </View>

            <View className="flex-1">
                <Text className={`font-medium ${isDestructive ? 'text-destructive' : 'text-foreground'}`}>
                    {title}
                </Text>
                {subtitle && (
                    <Text className="text-xs text-muted-foreground mt-0.5">{subtitle}</Text>
                )}
            </View>

            {hasSwitch ? (
                <Switch
                    value={switchValue}
                    onValueChange={onSwitchChange}
                    trackColor={{ false: '#767577', true: colors.primary }}
                />
            ) : rightElement ? (
                rightElement
            ) : (
                <ChevronRight size={18} color={colors.text} className="opacity-40" />
            )}
        </View>
    );

    if (hasSwitch) {
        return <View>{content}</View>;
    }

    return (
        <TouchableOpacity onPress={onPress}>
            {content}
        </TouchableOpacity>
    );
}
