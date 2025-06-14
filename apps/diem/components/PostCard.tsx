import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  Modal,
  FlatList,
} from 'react-native';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { BlurView } from 'expo-blur';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Author {
  id: string;
  name: string;
  username: string;
  avatar: string;
  verified: boolean;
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

interface PostCardProps {
  post: Post;
  showActions?: boolean;
  onPress?: () => void;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onBookmark?: () => void;
  onAuthorPress?: () => void;
}

export function PostCard({ post, showActions = true, onPress, onLike, onComment, onShare, onBookmark, onAuthorPress }: PostCardProps) {
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const renderVerifiedBadge = () => (
    <View style={styles.verifiedBadge}>
      <Ionicons name="checkmark-circle" size={16} color="#1DA1F2" />
    </View>
  );

  const renderImageModal = () => (
    <Modal
      visible={imageModalVisible}
      transparent={false}
      animationType="fade"
      onRequestClose={() => setImageModalVisible(false)}
      statusBarTranslucent={true}
    >
      <View style={styles.modalContainer}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => setImageModalVisible(false)}
        >
          <Ionicons name="close" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <FlatList
          data={post.images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={currentImageIndex}
          getItemLayout={(_, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item }}
              style={styles.fullscreenImage}
              resizeMode="contain"
            />
          )}
        />
        {post.images && post.images.length > 1 && (
          <View style={styles.pagination}>
            {post.images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  currentImageIndex === index && styles.activeDot
                ]}
              />
            ))}
          </View>
        )}
      </View>
    </Modal>
  );

  return (
    <Link href={`/post/${post.id}`} asChild>
      <TouchableOpacity style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onAuthorPress}>
            <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
          </TouchableOpacity>
          <View style={styles.authorInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{post.author.name}</Text>
              {post.author.verified && renderVerifiedBadge()}
              <Text style={styles.username}>@{post.author.username}</Text>
              <Text style={styles.dot}>·</Text>
              <Text style={styles.timeAgo}>{post.timeAgo}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-horizontal" size={20} color={Colors.text.secondary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.content}>{post.content}</Text>

        {post.images && post.images.length > 0 && (
          <TouchableOpacity 
            style={styles.imageContainer}
            onPress={() => {
              setCurrentImageIndex(0);
              setImageModalVisible(true);
            }}
          >
            <Image
              source={{ uri: post.images[0] }}
              style={styles.image}
              resizeMode="cover"
            />
            {post.images.length > 1 && (
              <View style={styles.imageCount}>
                <Text style={styles.imageCountText}>+{post.images.length - 1}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}

        {showActions && (
          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionButton} onPress={onComment}>
              <Ionicons name="chatbubble-outline" size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={onShare}>
              <Ionicons name="repeat-outline" size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={onLike}>
              <Ionicons name="heart-outline" size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={onBookmark}>
              <Ionicons name="bookmark-outline" size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={onShare}>
              <Ionicons name="share-outline" size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
          </View>
        )}

        {renderImageModal()}
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  authorInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  verifiedBadge: {
    marginHorizontal: 2,
  },
  username: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  dot: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  timeAgo: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  moreButton: {
    padding: 4,
  },
  content: {
    fontSize: 15,
    color: Colors.text.primary,
    marginTop: 4,
    marginBottom: 12,
    lineHeight: 20,
  },
  imageContainer: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: Colors.background.secondary,
  },
  imageCount: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  imageCountText: {
    color: Colors.text.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
  },
  actionButton: {
    padding: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    left: 16,
    zIndex: 1,
    padding: 8,
  },
  fullscreenImage: {
    width: SCREEN_WIDTH,
    height: '100%',
  },
  pagination: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.text.secondary,
  },
  activeDot: {
    backgroundColor: Colors.text.primary,
  },
}); 