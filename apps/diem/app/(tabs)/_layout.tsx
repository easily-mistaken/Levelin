import { Tabs } from 'expo-router';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { HapticTab } from '@/components/HapticTab';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.text.primary,
        tabBarInactiveTintColor: Colors.text.muted,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.background.primary,
          borderTopWidth: 1,
          borderTopColor: Colors.border.primary,
          height: 80,
          paddingBottom: 20,
          paddingTop: 14,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          letterSpacing: 0.5,
        },
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.focusedIcon]}>
              <Ionicons name="home" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'SEARCH',
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.focusedIcon]}>
              <Ionicons name="search" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: 'CREATE',
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.createButton, focused && styles.focusedCreate]}>
              <Ionicons name="add" size={28} color={Colors.background.primary} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'WALLET',
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.focusedIcon]}>
              <Ionicons name="wallet" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'PROFILE',
          tabBarShowLabel: false,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.focusedIcon]}>
              <Ionicons name="person" size={24} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focusedIcon: {
    backgroundColor: Colors.background.secondary,
  },
  createButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.text.primary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  focusedCreate: {
    backgroundColor: Colors.accent.secondary,
  },
});
