import { View, Text, Switch } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const Preferences = () => {

    const [isAutoSync, setIsAutoSync] = React.useState(false)
    const [isNotificationEnabled, setIsNotificationEnabled] = React.useState(false)

    const { colors, isDarkMode, toggleDarkMode } = useTheme()

    const settingsStyle = createSettingsStyles(colors)
    return (
        <LinearGradient colors={colors.gradients.surface} style={settingsStyle.section}>
            <Text style={settingsStyle.sectionTitle}>Preferences</Text>
            <View style={settingsStyle.settingItem}>
                <View style={settingsStyle.settingLeft}>
                    <LinearGradient colors={colors.gradients.primary} style={settingsStyle.settingIcon}>
                        <Ionicons name='moon' size={18} color={"white"} />
                    </LinearGradient>
                    <Text style={settingsStyle.settingText}>Dark Mode</Text>

                </View>
                <Switch
                    value={isDarkMode}
                    onValueChange={toggleDarkMode}
                    thumbColor={"white"}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    ios_backgroundColor={colors.border}
                />
            </View>
            <View style={settingsStyle.settingItem}>
                <View style={settingsStyle.settingLeft}>
                    <LinearGradient colors={colors.gradients.warning} style={settingsStyle.settingIcon}>
                        <Ionicons name='notifications' size={18} color={"white"} />
                    </LinearGradient>
                    <Text style={settingsStyle.settingText}>Notifications</Text>

                </View>
                <Switch
                    value={isNotificationEnabled}
                    onValueChange={() => setIsNotificationEnabled(!isNotificationEnabled)}
                    thumbColor={"white"}
                    trackColor={{ false: colors.border, true: colors.warning }}
                    ios_backgroundColor={colors.border}
                />
            </View>
            <View style={settingsStyle.settingItem}>
                <View style={settingsStyle.settingLeft}>
                    <LinearGradient colors={colors.gradients.success} style={settingsStyle.settingIcon}>
                        <Ionicons name='notifications' size={18} color={"white"} />
                    </LinearGradient>
                    <Text style={settingsStyle.settingText}>Auto Sync</Text>
                </View>
                <Switch
                    value={isAutoSync}
                    onValueChange={() => setIsAutoSync(!isAutoSync)}
                    thumbColor={"white"}
                    trackColor={{ false: colors.border, true: colors.success }}
                    ios_backgroundColor={colors.border}
                />
            </View>


        </LinearGradient>
    )
}

export default Preferences