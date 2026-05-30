import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'
import { createHomeStyles } from '@/assets/styles/home.style'
import useTheme from '@/hooks/useTheme'
import { LinearGradient } from 'expo-linear-gradient'

const LoadingSpinner = () => {
const {colors}=useTheme();
    const homeStyles=createHomeStyles(colors)
  return (
    <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
        <View style={homeStyles.loadingContainer}>
            <ActivityIndicator size={"large"} color={colors.primary} />
            <Text>Loading your todos...</Text>
        </View>
    </LinearGradient>
  )
}

export default LoadingSpinner