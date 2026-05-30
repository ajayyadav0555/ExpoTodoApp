import { View, Text, Alert, TouchableOpacity } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const DangerZone = () => {
    const { colors } = useTheme();

    const settingsStyle = createSettingsStyles(colors)

    const clearAllTodos = useMutation(api.todos.clearAllTodos)

    const handleResetApp = async () => {
        Alert.alert("Reset App", "Are you sure you want to reset the app?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete All",
                style: "destructive",
                onPress: async () => {
                    try {
                        const result = await clearAllTodos()
                        Alert.alert("App Reset",
                            `Successfully deleted ${result.deleteCount} todo${result.deleteCount === 1 ? "" : "s"}. Your app has been reset`
                        )
                    } catch (error) {
                        console.log("error while resetting app", error)
                        Alert.alert("Error", "Failed to reset app")
                    }
                }
            }
        ])
    }
    return (
        <LinearGradient colors={colors.gradients.surface} style={settingsStyle.section}>
            <Text style={settingsStyle.sectionTitleDanger}> Danger Zone</Text>
            <TouchableOpacity
                style={[settingsStyle.actionButton, { borderBottomWidth: 0 }]}
                onPress={handleResetApp}
                activeOpacity={0.7}
            >
                <View style={settingsStyle.actionLeft}>
                    <LinearGradient colors={colors.gradients.danger} style={settingsStyle.actionIcon}>
                        <Ionicons name="trash" size={20} color={"white"} />
                    </LinearGradient>
                    <Text style={settingsStyle.actionTextDanger}>Reset App</Text>
                </View>
                <Ionicons name='chevron-forward' size={18} color={colors.textMuted} />
            </TouchableOpacity>
        </LinearGradient>
    )
}

export default DangerZone