import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function AddScreen({ navigation }) {
  const [content, setContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = async () => {
    if (!content.trim()) return;

    setIsPosting(true);
    try {
      const response = await fetch('http://192.168.113.27:5000/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: 'You (Author)',
          avatar: 'https://i.pravatar.cc/150?img=11',
          time: 'Just now',
          image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
          content: content,
          likes: 0,
          comments: 0
        })
      });

      if (response.ok) {
        setContent('');
        // Navigate automatically to Social stream to view the newly pushed post!
        navigation.navigate('Social');
      }
    } catch (error) {
      console.error('Error posting:', error);
      alert('Failed to connect to backend.');
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>New Creation</Text>
        <TouchableOpacity style={[styles.headerBtn, !content.trim() && { backgroundColor: '#A9C0C8' }]} onPress={handlePost} disabled={!content.trim() || isPosting}>
          {isPosting ? <ActivityIndicator color="#fff" size="small" /> : <Text style={styles.headerBtnText}>Post</Text>}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.inputCard}>
          <TextInput 
            style={styles.textInput}
            placeholder="Share a recipe, meal, or health tip..."
            placeholderTextColor="#8A9D93"
            multiline
            textAlignVertical="top"
            value={content}
            onChangeText={setContent}
          />
        </View>

        <Text style={styles.sectionLabel}>Add Attachments</Text>
        <View style={styles.attachmentRow}>
          <TouchableOpacity style={styles.attachBtn}>
            <MaterialCommunityIcons name="camera-plus-outline" size={30} color="#345548" />
            <Text style={styles.attachText}>Photo/Video</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.attachBtn}>
            <MaterialCommunityIcons name="food-apple-outline" size={30} color="#799EAA" />
            <Text style={styles.attachText}>Add Meal</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.attachBtn}>
            <MaterialCommunityIcons name="run" size={30} color="#A03C28" />
            <Text style={styles.attachText}>Workout</Text>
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
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2C4C3B',
  },
  headerBtn: {
    backgroundColor: '#284B42',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  headerBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  content: {
    padding: 24,
  },
  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    minHeight: 180,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    marginBottom: 30,
  },
  textInput: {
    fontSize: 16,
    color: '#345548',
    minHeight: 140,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C4C3B',
    marginBottom: 16,
  },
  attachmentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  attachBtn: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  attachText: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: '500',
    color: '#657B72',
  },
});
