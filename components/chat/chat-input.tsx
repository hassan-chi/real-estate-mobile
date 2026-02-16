import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Send } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils'; // Assuming cn handles undefined inputs gracefully

type ChatInputProps = {
    onSend: (text: string) => void;
    isLoading?: boolean;
};

export const ChatInput = ({ onSend, isLoading }: ChatInputProps) => {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const [text, setText] = useState('');

    const handleSend = () => {
        if (text.trim() && !isLoading) {
            onSend(text.trim());
            setText('');
        }
    };

    return (
        <View className="flex-row items-center p-3 border-t border-border bg-background">
            <TextInput
                className={cn(
                    "flex-1 bg-muted/10 rounded-full px-4 py-3 mr-3 text-base max-h-32",
                    isDarkMode ? "text-white" : "text-black"
                )}
                placeholder="Type a message..."
                placeholderTextColor={isDarkMode ? "#A1A1A1" : "#9CA3AF"}
                value={text}
                onChangeText={setText}
                multiline
                maxLength={500}
            />
            <TouchableOpacity
                onPress={handleSend}
                disabled={!text.trim() || isLoading}
                className={cn(
                    "w-12 h-12 rounded-full items-center justify-center",
                    text.trim() && !isLoading ? "bg-foreground" : "bg-muted"
                )}
            >
                {isLoading ? (
                    <ActivityIndicator size="small" color={isDarkMode ? "#171717" : "#f7f7f7"} />
                ) : (
                    <Send size={20} color={isDarkMode ? "#171717" : "#ffffff"} />
                )}
            </TouchableOpacity>
        </View>
    );
};
