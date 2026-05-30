import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/assets/styles/home.style';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const TodoInput = () => {
    const { colors } = useTheme();
    const homeStyle = createHomeStyles(colors)
    const [newTodo, setNewTodo] = React.useState('')

    const addTodo = useMutation(api.todos.addTodo)
    const handleAddTodo = async () => {
        if (newTodo.trim()) {
            try {
                await addTodo({ text: newTodo })
                setNewTodo("")
            } catch (error) {
                console.log("error while adding",error)
                Alert.alert("Error", "Failed to add todo")
            }
        }
    }
    return (
        <View style={homeStyle.inputSection}>
            <View style={homeStyle.inputWrapper}>
                <TextInput
                    style={homeStyle.input}
                    placeholder='What needs to be done?'
                    value={newTodo}
                    onChangeText={setNewTodo}
                    onSubmitEditing={handleAddTodo}
                    placeholderTextColor={colors.textMuted}
                />
                <TouchableOpacity onPress={handleAddTodo} activeOpacity={0.8} disabled={!newTodo.trim()}>
                    <LinearGradient colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}

                        style={[homeStyle.addButton, !newTodo.trim() && homeStyle.addButtonDisabled]}>
                        <Ionicons name='add' size={24} color={"white"} />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default TodoInput