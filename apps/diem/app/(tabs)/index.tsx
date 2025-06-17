import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  useWindowDimensions,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { PostCard } from '@/components/PostCard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

interface Author {
  id: string;
  name: string;
  username: string;
  avatar: string;
  verified: boolean;
}

interface Post {
  id: string;
  author: Author;
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  shares: number;
  timeAgo: string;
}

const MOCK_POSTS: Post[] = [
  {
    id: '1',
    author: {
      id: '1',
      name: 'BookLover',
      username: 'booklover',
      avatar: 'https://picsum.photos/200',
      verified: false,
    },
    content: 'Currently halfway through "Atomic Habits" by James Clear. The 1% better every day principle is simple yet powerful. Small changes compound over time.',
    images: ['https://picsum.photos/800/600'],
    likes: 47,
    comments: 12,
    shares: 8,
    timeAgo: '4h',
  },
  {
    id: '2',
    author: {
      id: '2',
      name: 'ProductiveGuy',
      username: 'productiveguy',
      avatar: 'https://picsum.photos/201',
      verified: true,
    },
    content: 'Just completed my 30-day morning routine challenge! 🌅 Waking up at 5 AM every day has been transformative. The key is consistent sleep schedule and having something to look forward to each morning.\n\nNext challenge: reading 20 pages daily for the next month. Who\'s joining? 📚',
    likes: 89,
    comments: 23,
    shares: 12,
    timeAgo: '2h',
  },
];

const Tab = createMaterialTopTabNavigator();

function ForYouScreen() {
  const [refreshing, setRefreshing] = React.useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    // TODO: Implement refresh logic
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <ScrollView
      style={styles.feed}
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      contentContainerStyle={styles.feedContent}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={Colors.text.primary}
        />
      }
    >
      {MOCK_POSTS.map((post) => (
        <PostCard 
          key={post.id} 
          post={post}
          onPress={() => console.log('Open post:', post.id)}
          onLike={() => console.log('Like post:', post.id)}
          onComment={() => console.log('Comment on post:', post.id)}
          onShare={() => console.log('Share post:', post.id)}
          onBookmark={() => console.log('Bookmark post:', post.id)}
          onAuthorPress={() => console.log('Open profile:', post.author.username)}
        />
      ))}
      
      <View style={styles.loadingMore}>
        <Text style={styles.loadingText}>Loading more posts...</Text>
      </View>
    </ScrollView>
  );
}

function FollowingScreen() {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No posts from following yet</Text>
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const layout = useWindowDimensions();

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        {/* Logo */}
        <View style={styles.logo}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>D</Text>
          </View>
        </View>

        {/* Direct Message Icon */}
        <TouchableOpacity 
          style={styles.dmButton}
          onPress={() => console.log('Direct Messages')}
          activeOpacity={0.7}
        >
          <Ionicons name="paper-plane-outline" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
      </View>

      <Tab.Navigator
        screenOptions={{
          tabBarStyle: styles.tabBar,
          tabBarIndicatorStyle: styles.tabIndicator,
          tabBarLabelStyle: styles.tabLabel,
          tabBarActiveTintColor: Colors.text.primary,
          tabBarInactiveTintColor: Colors.text.muted,
          tabBarPressColor: 'transparent',
        }}
      >
        <Tab.Screen name="For You" component={ForYouScreen} />
        <Tab.Screen name="Following" component={FollowingScreen} />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingVertical: '3%',
    backgroundColor: Colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.secondary,
    zIndex: 100,
  },
  logo: {
    flex: 1,
  },
  logoContainer: {
    width: 40,
    height: 40,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -0.5,
  },
  dmButton: {
    padding: '2%',
  },
  tabBar: {
    backgroundColor: Colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.secondary,
    shadowOpacity: 0,
    elevation: 0,
    height: 44,
  },
  tabLabel: {
    fontSize: 15,
    fontWeight: '600',
    textTransform: 'none',
  },
  tabIndicator: {
    backgroundColor: Colors.text.primary,
  },
  feed: {
    flex: 1,
  },
  feedContent: {
    paddingBottom: '20%',
  },
  loadingMore: {
    paddingVertical: '5%',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: Colors.text.muted,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.text.muted,
    fontWeight: '500',
  },
});
