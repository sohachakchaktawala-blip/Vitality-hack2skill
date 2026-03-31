import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function OnboardingScreen({ navigation }) {
  const [selectedGoal, setSelectedGoal] = useState(null);
  
  const goals = [
    { id: 'anti', name: 'Anti-inflammatory', icon: 'leaf' },
    { id: 'protein', name: 'High Protein', icon: 'dumbbell' },
    { id: 'digestive', name: 'Digestive Health', icon: 'sprout' },
    { id: 'energy', name: 'Energy Boost', icon: 'lightning-bolt' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* Logo Profile */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Vitality</Text>
          <View style={styles.logoUnderline} />
        </View>

        {/* Hero Image */}
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800' }} 
          style={styles.heroImage} 
        />

        {/* Header Text */}
        <Text style={styles.title}>How do you want to{"\n"}feel today?</Text>
        <Text style={styles.subtitle}>
          Personalize your nourishment journey by selecting your primary wellness focus.
        </Text>

        {/* Goal Buttons */}
        <View style={styles.goalsContainer}>
          {goals.map(goal => {
            const isActive = selectedGoal === goal.id;
            return (
              <TouchableOpacity 
                key={goal.id} 
                style={[styles.goalBtn, isActive && styles.goalBtnActive]} 
                onPress={() => setSelectedGoal(goal.id)}
                activeOpacity={0.7}
              >
                <Text style={[styles.goalText, isActive && styles.goalTextActive]}>{goal.name}</Text>
                <MaterialCommunityIcons name={goal.icon} size={22} color={isActive ? '#fff' : '#415D50'} />
              </TouchableOpacity>
            )
          })}
        </View>

        {/* Start Button */}
        <TouchableOpacity 
          style={[styles.startBtn, !selectedGoal && styles.startBtnDisabled]} 
          onPress={() => {
            if (selectedGoal) {
              // replace allows us to clear the back-history so user can't swipe back to onboarding!
              navigation.replace('Tabs');
            }
          }}
          activeOpacity={selectedGoal ? 0.8 : 1}
        >
          <Text style={styles.startBtnText}>Start My Journey</Text>
        </TouchableOpacity>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 35,
  },
  logoText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#284B42',
    letterSpacing: -0.5,
  },
  logoUnderline: {
    width: 40,
    height: 3,
    backgroundColor: '#567A83',
    marginTop: 6,
    borderRadius: 2,
  },
  heroImage: {
    width: '100%',
    height: 240,
    borderRadius: 24,
    marginBottom: 35,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#2C4C3B',
    textAlign: 'left',
    width: '100%',
    lineHeight: 40,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#415D50',
    lineHeight: 24,
    textAlign: 'left',
    width: '100%',
    marginBottom: 35,
  },
  goalsContainer: {
    width: '100%',
    marginBottom: 30,
  },
  goalBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E8F4EA',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 16,
    marginBottom: 15,
  },
  goalBtnActive: {
    backgroundColor: '#284B42',
  },
  goalText: {
    fontSize: 16,
    color: '#284B42',
    fontWeight: '700',
  },
  goalTextActive: {
    color: '#fff',
  },
  startBtn: {
    backgroundColor: '#799EAA',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: 'center',
    shadowColor: '#799EAA',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  startBtnDisabled: {
    backgroundColor: '#A9C0C8',
    shadowOpacity: 0,
  },
  startBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  }
});
