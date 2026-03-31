import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, StyleSheet, Platform } from 'react-native';

import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import PantryScreen from './screens/PantryScreen';
import AddScreen from './screens/AddScreen';
import SocialScreen from './screens/SocialScreen';
import RecipeScreen from './screens/RecipeScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
            else if (route.name === 'Pantry') iconName = focused ? 'file-cabinet' : 'file-cabinet';
            else if (route.name === 'Add') iconName = focused ? 'plus-circle' : 'plus-circle-outline';
            else if (route.name === 'Social') iconName = focused ? 'account-group' : 'account-group-outline';

            return (
              <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
                <MaterialCommunityIcons name={iconName} size={26} color={focused ? '#2C4C3B' : '#8A9D93'} />
              </View>
            );
          },
          tabBarActiveTintColor: '#2C4C3B',
          tabBarInactiveTintColor: '#8A9D93',
          headerShown: false,
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: -5, paddingBottom: 5 },
          tabBarStyle: {
            height: Platform.OS === 'ios' ? 90 : 70, backgroundColor: '#ffffff',
            borderTopLeftRadius: 30, borderTopRightRadius: 30, elevation: 20, borderTopWidth: 0,
            shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 15, paddingHorizontal: 10,
            paddingTop: 10, paddingBottom: Platform.OS === 'ios' ? 25 : 15
          }
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Pantry" component={PantryScreen} />
        <Tab.Screen name="Add" component={AddScreen} />
        <Tab.Screen name="Social" component={SocialScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Onboarding">
        {/* Force onboarding to be the first page loaded */}
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Tabs" component={TabNavigator} />
        <Stack.Screen name="RecipeScreen" component={RecipeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  iconContainer: { padding: 6, borderRadius: 12, marginTop: 5 },
  iconContainerActive: { backgroundColor: '#E8F4EA' }
});
