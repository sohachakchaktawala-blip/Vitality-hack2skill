import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, ImageBackground, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialCommunityIcons name="menu" size={28} color="#2C4C3B" />
        </TouchableOpacity>
        <Text style={styles.logoText}>Vitality</Text>
        <Image 
          source={{ uri: 'https://i.pravatar.cc/150?img=11' }} 
          style={styles.avatar} 
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingText}>Good morning!</Text>
          <Text style={styles.subGreetingText}>You're set for an <Text style={{color: '#2C4C3B'}}>Energy Boost.</Text></Text>
        </View>
        
        {/* Top Pick Card */}
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' }} 
          style={styles.topPickCard}
          imageStyle={{ borderRadius: 24 }}
        >
          <View style={styles.gradientOverlay}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>RECOMMENDED</Text>
            </View>
            <Text style={styles.topPickTitle}>Top Pick for your Energy Goal</Text>
            <Text style={styles.topPickDesc}>Mediterranean Quinoa Power Bowl with citrus-infused vinaigrette.</Text>
            
            <TouchableOpacity style={styles.recipeBtn} onPress={() => navigation.navigate('RecipeScreen', { title: 'Mediterranean Quinoa Power Bowl', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' })}>
              <Text style={styles.recipeBtnText}>View Recipe</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* Fridge Update Card */}
        <View style={styles.fridgeCard}>
          <View style={styles.iconCircleRed}>
            <MaterialCommunityIcons name="delete-outline" size={20} color="#5C3B35" />
          </View>
          <Text style={styles.cardHeaderTitle}>Fridge Update</Text>
          <Text style={styles.fridgeText}>Kale & Berries expire in <Text style={styles.urgentText}>2 days</Text>.</Text>
          
          <View style={styles.fridgeFooter}>
            <View style={styles.overlapImages}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?auto=format&fit=crop&q=80&w=100' }} style={[styles.foodThumb, { zIndex: 1 }]} />
              <Image source={{ uri: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=100' }} style={[styles.foodThumb, { marginLeft: -15, zIndex: 0 }]} />
            </View>
            <TouchableOpacity style={styles.actionArrowBtn} onPress={() => navigation.navigate('RecipeScreen', { title: 'Leftover Kale & Berries Salad', image: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?auto=format&fit=crop&q=80&w=800' })}>
              <Text style={styles.actionText}>Cook them now</Text>
              <MaterialCommunityIcons name="arrow-right" size={20} color="#2C4C3B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Daily Spice Fact */}
        <View style={styles.spiceCard}>
          <View style={styles.iconCircleGreen}>
            <MaterialCommunityIcons name="book-open-variant" size={20} color="#2C4C3B" />
          </View>
          <Text style={styles.spiceSubtext}>DAILY SPICE FACT</Text>
          <Text style={styles.spiceTitle}>Ginger reduces inflammation and aids digestion.</Text>
          <Text style={styles.spiceCaption}>Tap to learn how to prep ginger for maximum benefit</Text>
        </View>

        {/* Mindful Movement */}
        <View style={styles.movementCard}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=300' }} style={styles.movementImg} />
          <View style={styles.movementContent}>
            <Text style={styles.movementTitle}>Mindful Movement</Text>
            <Text style={styles.movementDesc}>Complete a 5-minute stretch to sustain your energy peak.</Text>
            <View style={styles.tagsRow}>
              <Text style={styles.tagLabel}>5 MIN</Text>
              <Text style={styles.tagLabel}>BEGINNER</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    backgroundColor: '#FFF9F2',
    paddingBottom: 10,
  },
  logoText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0D382B',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120, // space for tab bar
  },
  greetingSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  greetingText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#345548',
  },
  subGreetingText: {
    fontSize: 16,
    color: '#657B72',
    marginTop: 5,
  },
  topPickCard: {
    width: '100%',
    height: 340,
    borderRadius: 24,
    marginBottom: 20,
    justifyContent: 'flex-end',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  gradientOverlay: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    padding: 24,
    // Add backdrop blur for premium feel
  },
  badge: {
    backgroundColor: '#C5DEC8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  badgeText: {
    color: '#2C4C3B',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  topPickTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#153C2D',
    marginBottom: 8,
  },
  topPickDesc: {
    color: '#3E5C50',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 20,
  },
  recipeBtn: {
    backgroundColor: '#799EAA',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  recipeBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  fridgeCard: {
    backgroundColor: '#FDF1E1',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
  },
  iconCircleRed: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#F3B4A4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardHeaderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#153C2D',
    marginBottom: 8,
  },
  fridgeText: {
    fontSize: 15,
    color: '#415D50',
    marginBottom: 20,
  },
  urgentText: {
    color: '#A03C28',
    fontWeight: '700',
  },
  fridgeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  overlapImages: {
    flexDirection: 'row',
  },
  foodThumb: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FDF1E1',
  },
  actionArrowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    color: '#153C2D',
    fontWeight: '600',
    fontSize: 14,
    marginRight: 4,
  },
  spiceCard: {
    backgroundColor: '#EBE2D5',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  iconCircleGreen: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#BDD6C6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  spiceSubtext: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#345548',
    marginBottom: 10,
  },
  spiceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#284B42',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 24,
  },
  spiceCaption: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#657B72',
    textAlign: 'center',
  },
  movementCard: {
    backgroundColor: '#FDF1E1',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  movementImg: {
    width: 80,
    height: 80,
    borderRadius: 16,
    marginRight: 16,
  },
  movementContent: {
    flex: 1,
  },
  movementTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#284B42',
    marginBottom: 4,
  },
  movementDesc: {
    fontSize: 12,
    color: '#415D50',
    lineHeight: 16,
    marginBottom: 10,
  },
  tagsRow: {
    flexDirection: 'row',
  },
  tagLabel: {
    backgroundColor: '#EAE1D3',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 9,
    fontWeight: '700',
    color: '#415D50',
    marginRight: 8,
  }
});
