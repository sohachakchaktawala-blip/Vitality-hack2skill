import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function RecipeScreen({ navigation, route }) {
  const { title = 'Mediterranean Quinoa Power Bowl', image = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' } = route.params || {};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <Image source={{ uri: image }} style={styles.heroImage} />
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={28} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>With citrus-infused vinaigrette.</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
               <MaterialCommunityIcons name="clock-outline" size={20} color="#2C4C3B" />
               <Text style={styles.statText}>25 mins</Text>
            </View>
            <View style={styles.statBox}>
               <MaterialCommunityIcons name="fire" size={20} color="#2C4C3B" />
               <Text style={styles.statText}>420 kcal</Text>
            </View>
            <View style={[styles.statBox, {backgroundColor: '#C5DEC8'}]}>
               <MaterialCommunityIcons name="leaf" size={20} color="#2C4C3B" />
               <Text style={styles.statText}>Vegan</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Ingredients required</Text>
          {['1 cup Quinoa', 'Cherry Tomatoes', 'Fresh Cucumber (diced)', 'Feta Cheese crumble', 'Lemon zest and juice'].map((item, idx) => (
            <View key={idx} style={styles.ingredientRow}>
              <View style={styles.ingredientBullet}></View>
              <Text style={styles.ingredientText}>{item}</Text>
            </View>
          ))}

          <Text style={[styles.sectionTitle, {marginTop: 30}]}>Cooking Instructions</Text>
          <Text style={styles.instructionsText}>
            1. Rinse quinoa in a mesh strainer and boil until fluffy and light (about 12 minutes).{"\n\n"}
            2. Chop all fresh veggies finely to match the grain size. This ensures the best texture in every bite.{"\n\n"}
            3. Whisk together lemon juice, olive oil, and herbs for the dressing.{"\n\n"}
            4. Mix thoroughly in a large bowl and top with the feta cheese crumble right before serving!
          </Text>
          
          <TouchableOpacity style={styles.cookBtn} onPress={() => alert('Starting step sequence on full screen!')}>
             <Text style={styles.cookBtnText}>Start Cooking Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF9F2' },
  heroImage: { width: '100%', height: 380 },
  backBtn: { position: 'absolute', top: 50, left: 24, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 25 },
  content: { padding: 24, borderTopLeftRadius: 36, borderTopRightRadius: 36, backgroundColor: '#FFF9F2', marginTop: -40 },
  title: { fontSize: 26, fontWeight: '800', color: '#153C2D', marginBottom: 8, lineHeight: 32 },
  subtitle: { fontSize: 16, color: '#657B72', marginBottom: 25, fontWeight: '500' },
  statsRow: { flexDirection: 'row', marginBottom: 30 },
  statBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EBE2D5', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14, marginRight: 10 },
  statText: { marginLeft: 6, fontSize: 13, fontWeight: '700', color: '#2C4C3B' },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#153C2D', marginBottom: 15 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, backgroundColor: '#fff', padding: 14, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.02, elevation: 1 },
  ingredientBullet: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#567A83', marginRight: 15 },
  ingredientText: { fontSize: 15, color: '#345548', fontWeight: '600' },
  instructionsText: { fontSize: 15, color: '#415D50', lineHeight: 24, marginBottom: 40 },
  cookBtn: { backgroundColor: '#567A83', paddingVertical: 20, borderRadius: 22, alignItems: 'center', marginBottom: 60, shadowColor: '#567A83', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: {width:0, height:6} },
  cookBtnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 }
});
