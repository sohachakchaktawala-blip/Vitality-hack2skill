import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Image, Dimensions, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Automatically pointing to the user's previously detected local IP network via the backend port
const API_URL = 'http://192.168.113.27:5000/api/posts';

export default function SocialScreen() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [likedPosts, setLikedPosts] = useState({});

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Error fetching backend posts:', error);
      // Fallback local state if backend is off temporarily
      setPosts([{
          id: '1', user: 'Sarah Jenkins', avatar: 'https://i.pravatar.cc/150?img=5',
          time: '2 hours ago', image: 'https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=800',
          content: 'Just tried the zero-waste broccoli soup recipe! 🥦💚 #ZeroWaste', likes: 124, comments: 12
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    if (likedPosts[postId]) return; // prevent multi likes
    
    // Optimistic UI update
    setPosts(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          return { ...post, likes: post.likes + 1 };
        }
        return post;
      })
    );
    
    setLikedPosts(prev => ({...prev, [postId]: true}));

    // Backend update
    try {
      await fetch(`http://192.168.113.27:5000/api/posts/${postId}/like`, { method: 'POST' });
    } catch (err) {
      console.log('Backend like update failed', err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* App Header */}
      <View style={styles.header}>
        <Text style={styles.logoText}>Community</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons name="heart-outline" size={24} color="#2C4C3B" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons name="facebook-messenger" size={24} color="#2C4C3B" />
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
           <ActivityIndicator size="large" color="#2C4C3B" />
           <Text style={{ marginTop: 10, color: '#345548' }}>Connecting to Backend...</Text>
        </View>
      ) : (
      <FlatList 
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{item.user}</Text>
                <Text style={styles.postTime}>{item.time}</Text>
              </View>
              <TouchableOpacity>
                <MaterialCommunityIcons name="dots-horizontal" size={24} color="#2C4C3B" />
              </TouchableOpacity>
            </View>
            
            {/* Post Image */}
            <Image source={{ uri: item.image }} style={styles.postImage} />
            
            {/* Post Actions */}
            <View style={styles.postActions}>
              <View style={styles.actionGroupLeft}>
                <TouchableOpacity style={styles.actionBtn} onPress={() => handleLike(item.id)}>
                  <MaterialCommunityIcons 
                    name={likedPosts[item.id] ? "heart" : "heart-outline"} 
                    size={28} 
                    color={likedPosts[item.id] ? "#C6463A" : "#2C4C3B"} 
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                  <MaterialCommunityIcons name="chat-outline" size={28} color="#2C4C3B" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                  <MaterialCommunityIcons name="send-outline" size={28} color="#2C4C3B" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <MaterialCommunityIcons name="bookmark-outline" size={28} color="#2C4C3B" />
              </TouchableOpacity>
            </View>

            {/* Likes Count */}
            <Text style={styles.likesText}>{item.likes} likes</Text>

            {/* Post Caption */}
            <View style={styles.captionContainer}>
              <Text style={styles.captionText}>
                <Text style={styles.captionUser}>{item.user} </Text>
                {item.content}
              </Text>
            </View>
            
            <TouchableOpacity>
              <Text style={styles.viewCommentsText}>View all {item.comments} comments</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F2',
  },
  header: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 15,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0D382B',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 15,
  },
  listContainer: {
    paddingBottom: 120,
  },
  postCard: {
    backgroundColor: '#FFF9F2',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EBE2D5',
    paddingBottom: 15,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#D4C9BD',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#153C2D',
  },
  postTime: {
    fontSize: 11,
    color: '#657B72',
    marginTop: 1,
  },
  postImage: {
    width: width,
    height: width, // Square image
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 12,
    marginBottom: 8,
  },
  actionGroupLeft: {
    flexDirection: 'row',
  },
  actionBtn: {
    marginRight: 16,
  },
  likesText: {
    paddingHorizontal: 15,
    fontWeight: '700',
    color: '#153C2D',
    marginBottom: 6,
    fontSize: 14,
  },
  captionContainer: {
    paddingHorizontal: 15,
    marginBottom: 6,
  },
  captionUser: {
    fontWeight: '700',
    color: '#153C2D',
  },
  captionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#345548',
  },
  viewCommentsText: {
    paddingHorizontal: 15,
    color: '#8A9D93',
    fontSize: 14,
    marginTop: 2,
  }
});
