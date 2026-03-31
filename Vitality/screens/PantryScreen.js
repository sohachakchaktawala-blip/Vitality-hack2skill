import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function PantryScreen({ navigation }) {
  const [ingredients, setIngredients] = useState([
    { id: 1, name: 'Quinoa', icon: 'grass', bgColor: '#E8F4EA', active: true },
    { id: 2, name: 'Chickpeas', icon: 'dots-grid', bgColor: '#FDF1E1', active: false },
    { id: 3, name: 'Kale', icon: 'leaf', bgColor: '#FDF1E1', active: false },
    { id: 4, name: 'Lemon', icon: 'fruit-citrus', bgColor: '#FDF1E1', active: false },
    { id: 5, name: 'Avocado', icon: 'flower', bgColor: '#E8F4EA', active: true },
    { id: 6, name: 'OTHER', icon: 'plus', bgColor: '#FDF1E1', active: false, dashed: true },
  ]);

  const toggleIngredient = (id) => {
    setIngredients(ingredients.map(ing => {
      if (ing.id === id && !ing.dashed) {
        return { ...ing, active: !ing.active, bgColor: !ing.active ? '#E8F4EA' : '#FDF1E1' };
      }
      return ing;
    }));
  };

  const getActiveIngredientsText = () => {
    const active = ingredients.filter(i => i.active && !i.dashed).map(i => i.name);
    if (active.length === 0) return 'Custom Generated Recipes';
    return `Generated with: ${active.join(', ')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialCommunityIcons name="menu" size={28} color="#2C4C3B" />
        </TouchableOpacity>
        <Text style={styles.logoText}>Vitality</Text>
        <TouchableOpacity style={styles.avatarPlaceholder}>
          <MaterialCommunityIcons name="face-man-profile" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>What's in your{"\n"}kitchen?</Text>
        <Text style={styles.pageSubtitle}>
          Select your available ingredients and we'll curate the perfect meal for your wellness goals.
        </Text>

        <View style={styles.searchBar}>
          <MaterialCommunityIcons name="magnify" size={22} color="#8A9D93" />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search ingredients..."
            placeholderTextColor="#8A9D93"
          />
        </View>

        <View style={styles.grid}>
          {ingredients.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={[styles.itemCard, { backgroundColor: item.bgColor }, item.dashed && styles.itemCardDashed]}
              onPress={() => toggleIngredient(item.id)}
              activeOpacity={0.8}
            >
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name={item.icon} size={24} color="#345548" />
              </View>
              <Text style={styles.itemText}>{item.name}</Text>
              {item.active && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Action Bottom Card */}
        <View style={styles.curatedCard}>
          <MaterialCommunityIcons name="silverware-fork-knife" size={140} color="rgba(255,255,255,0.15)" style={styles.bgIcon} />
          <Text style={styles.curatedTitle}>Feeling{"\n"}adventurous?</Text>
          <Text style={styles.curatedDesc}>Try our curated 'Garden Fresh' bowl using your current selection.</Text>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.curatedBtn} onPress={() => navigation.navigate('RecipeScreen', { title: 'Garden Fresh Bowl', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800' })}>
              <Text style={styles.curatedBtnText}>VIEW CURATED</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.generateBtn} onPress={() => navigation.navigate('RecipeScreen', { title: getActiveIngredientsText(), image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800' })}>
            <MaterialCommunityIcons name="creation" size={22} color="#fff" />
            <Text style={styles.generateBtnText}>Generate Healthy Recipe</Text>
          </TouchableOpacity>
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
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#567A83',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  pageTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#345548',
    marginTop: 15,
    lineHeight: 40,
  },
  pageSubtitle: {
    fontSize: 15,
    color: '#415D50',
    marginTop: 10,
    marginBottom: 24,
    lineHeight: 22,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBE2D5',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 30,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#345548',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  itemCard: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  itemCardDashed: {
    borderWidth: 1.5,
    borderColor: '#D4C9BD',
    borderStyle: 'dashed',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  itemText: {
    color: '#153C2D',
    fontWeight: '600',
    fontSize: 15,
  },
  activeIndicator: {
    width: 24,
    height: 3,
    backgroundColor: '#345548',
    borderRadius: 2,
    marginTop: 6,
  },
  curatedCard: {
    backgroundColor: '#D1DAD4',
    borderRadius: 24,
    padding: 24,
    marginTop: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  bgIcon: {
    position: 'absolute',
    right: -20,
    bottom: -30,
  },
  curatedTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#153C2D',
    marginBottom: 10,
  },
  curatedDesc: {
    fontSize: 13,
    color: '#415D50',
    lineHeight: 18,
    marginBottom: 20,
    maxWidth: '70%',
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  curatedBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  curatedBtnText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#345548',
    letterSpacing: 0.5,
  },
  generateBtn: {
    backgroundColor: '#567A83',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 10,
  },
  generateBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 8,
  }
});
