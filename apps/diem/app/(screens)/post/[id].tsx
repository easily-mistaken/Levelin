import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PostCard } from '@/components/PostCard';

interface Comment {
  id: string;
  author: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  images?: string[];
  likes: number;
  replies?: Comment[];
  replyTo?: string;
  timeAgo: string;
  shares?: number;
}

interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  shares: number;
  timeAgo: string;
}

export default function PostScreen() {
  const insets = useSafeAreaInsets();
  const [replyText, setReplyText] = useState('');

  // Mock data - replace with real data
  const post: Post = {
    id: '1',
    author: {
      id: '1',
      name: 'John Doe',
      username: 'johndoe',
      avatar: 'https://picsum.photos/200',
      verified: true,
    },
    content: 'This is a test post',
    images: ['https://picsum.photos/800/600'],
    likes: 42,
    comments: 7,
    shares: 3,
    timeAgo: '2h',
  };

  const comments: Comment[] = [
    {
      id: '1',
      author: {
        id: '2',
        name: 'Jane Smith',
        username: 'janesmith',
        avatar: 'https://picsum.photos/201',
        verified: false,
      },
      content: 'Great post! 👏',
      likes: 5,
      replies: [],
      timeAgo: '1h',
      shares: 0,
    },
    {
      id: '2',
      author: {
        id: '3',
        name: 'Bob Wilson',
        username: 'bobwilson',
        avatar: 'https://picsum.photos/202',
        verified: true,
      },
      content: 'Interesting perspective!',
      likes: 3,
      replies: [],
      timeAgo: '30m',
      shares: 0,
    },
  ];

  const renderComment = (comment: Comment) => (
    <PostCard
      key={comment.id}
      post={{
        id: comment.id,
        author: comment.author,
        content: comment.content,
        images: comment.images,
        likes: comment.likes,
        comments: comment.replies?.length || 0,
        shares: comment.shares || 0,
        timeAgo: comment.timeAgo,
      }}
      showActions={true}
      onPress={() => {}}
      onLike={() => {}}
      onComment={() => {}}
      onShare={() => {}}
      onBookmark={() => {}}
    />
  );

  return (
    <SafeAreaView style={styles.container}> 
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView 
        style={styles.scrollView}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
      >
        <PostCard post={post} showActions={true} />
        
        <View style={styles.commentsSection}>
          {comments.map(comment => renderComment(comment))}
        </View>
      </ScrollView>

      <View style={[
        styles.replyContainer,
      ]}>
        <View style={styles.replyInputContainer}>
          <TextInput
            style={styles.replyInput}
            placeholder="Post your reply..."
            placeholderTextColor={Colors.text.secondary}
            value={replyText}
            onChangeText={setReplyText}
            multiline
          />
          <View style={styles.replyActions}>
            <View style={styles.replyMediaButtons}>
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="image-outline" size={24} color={Colors.accent.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.mediaButton}>
                <Ionicons name="camera-outline" size={24} color={Colors.accent.primary} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity 
              style={[
                styles.replyButton,
                !replyText.trim() && styles.replyButtonDisabled
              ]}
              disabled={!replyText.trim()}
            >
              <Text style={[
                styles.replyButtonText,
                !replyText.trim() && styles.replyButtonTextDisabled
              ]}>Reply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  commentsSection: {
    paddingTop: 8,
  },
  replyContainer: {
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
    backgroundColor: Colors.background.primary,
  },
  replyInputContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  replyInput: {
    color: Colors.text.primary,
    fontSize: 16,
    minHeight: 40,
    maxHeight: 120,
    padding: 0,
  },
  replyActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  replyMediaButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  mediaButton: {
    padding: 4,
  },
  replyButton: {
    backgroundColor: Colors.accent.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  replyButtonDisabled: {
    backgroundColor: Colors.accent.primary + '40',
  },
  replyButtonText: {
    color: Colors.text.primary,
    fontWeight: '600',
  },
  replyButtonTextDisabled: {
    opacity: 0.5,
  },
}); 