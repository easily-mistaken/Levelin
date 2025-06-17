import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const { width } = Dimensions.get('window');

const BANNER_HEIGHT = 150;
const PROFILE_IMAGE_SIZE = 80;
const PROFILE_IMAGE_BORDER = 4;

const MOCK_USER = {
  name: 'Sharath chandra',
  username: '@sharathisgmi',
  bio: 'Building something cool | Web3 Developer',
  followers: 501,
  following: 214,
  joinDate: 'December 2021',
  location: 'India',
  profileImage: 'https://picsum.photos/200',
  bannerImage: 'https://picsum.photos/800/400',
};

const Tab = createMaterialTopTabNavigator();

function PostsScreen() {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.placeholderText}>No posts to show</Text>
    </View>
  );
}

function RepliesScreen() {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.placeholderText}>No replies to show</Text>
    </View>
  );
}

function TargetsScreen() {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.placeholderText}>No targets to show</Text>
    </View>
  );
}

function MediaScreen() {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.placeholderText}>No media to show</Text>
    </View>
  );
}

function LikesScreen() {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.placeholderText}>No likes to show</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const handleShare = () => {
    // TODO: Implement share bottom sheet
    console.log('Share profile');
  };

  const handleEditProfile = () => {
    // TODO: Implement edit profile navigation
    console.log('Edit profile');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[2]} // Make tabs sticky
      >
        {/* Banner Image */}
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: MOCK_USER.bannerImage }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            {/* Profile Image */}
            <View style={styles.profileImageContainer}>
              <Image
                source={{ uri: MOCK_USER.profileImage }}
                style={styles.profileImage}
              />
            </View>

            {/* Actions Row */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.shareButton}
                onPress={handleShare}
              >
                <Ionicons name="share-outline" size={22} color={Colors.text.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.editButton}
                onPress={handleEditProfile}
              >
                <Text style={styles.editButtonText}>Edit profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Profile Info */}
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{MOCK_USER.name}</Text>
            <Text style={styles.username}>{MOCK_USER.username}</Text>
            <Text style={styles.bio}>{MOCK_USER.bio}</Text>

            {/* Location and Join Date */}
            <View style={styles.metaInfo}>
              <View style={styles.metaItem}>
                <Ionicons name="location-outline" size={16} color={Colors.text.muted} />
                <Text style={styles.metaText}>{MOCK_USER.location}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="calendar-outline" size={16} color={Colors.text.muted} />
                <Text style={styles.metaText}>Joined {MOCK_USER.joinDate}</Text>
              </View>
            </View>

            {/* Followers/Following */}
            <View style={styles.statsRow}>
              <TouchableOpacity style={styles.statsItem}>
                <Text style={styles.statsValue}>{MOCK_USER.following}</Text>
                <Text style={styles.statsLabel}> Following</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.statsItem}>
                <Text style={styles.statsValue}>{MOCK_USER.followers}</Text>
                <Text style={styles.statsLabel}> Followers</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Tabs Section */}
        <View style={styles.tabsContainer}>
          <Tab.Navigator
            screenOptions={{
              tabBarStyle: styles.tabBar,
              tabBarIndicatorStyle: styles.tabIndicator,
              tabBarLabelStyle: styles.tabLabel,
              tabBarActiveTintColor: Colors.text.primary,
              tabBarInactiveTintColor: Colors.text.muted,
              tabBarPressColor: 'transparent',
              tabBarScrollEnabled: true,
              tabBarItemStyle: styles.tabItem,
            }}
          >
            <Tab.Screen name="Posts" component={PostsScreen} />
            <Tab.Screen name="Replies" component={RepliesScreen} />
            <Tab.Screen name="Targets" component={TargetsScreen} />
            <Tab.Screen name="Media" component={MediaScreen} />
            <Tab.Screen name="Likes" component={LikesScreen} />
          </Tab.Navigator>
        </View>
      </ScrollView>
    </View>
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
  bannerContainer: {
    height: BANNER_HEIGHT,
    width: '100%',
    backgroundColor: Colors.background.secondary,
  },
  bannerImage: {
    height: '100%',
    width: '100%',
  },
  profileSection: {
    marginTop: -(PROFILE_IMAGE_SIZE / 2),
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
  },
  profileImageContainer: {
    width: PROFILE_IMAGE_SIZE,
    height: PROFILE_IMAGE_SIZE,
    borderRadius: PROFILE_IMAGE_SIZE / 2,
    borderWidth: PROFILE_IMAGE_BORDER,
    borderColor: Colors.background.primary,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: PROFILE_IMAGE_SIZE / 2,
  },
  shareButton: {
    padding: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    backgroundColor: Colors.background.secondary,
  },
  editButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border.primary,
    backgroundColor: Colors.background.secondary,
  },
  editButtonText: {
    color: Colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  profileInfo: {
    paddingHorizontal: 16,
    marginTop: 4,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 1,
  },
  username: {
    fontSize: 15,
    color: Colors.text.muted,
    marginBottom: 8,
  },
  bio: {
    fontSize: 15,
    color: Colors.text.primary,
    marginBottom: 8,
    lineHeight: 20,
  },
  metaInfo: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 14,
    color: Colors.text.muted,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  statsItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsValue: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  statsLabel: {
    fontSize: 15,
    color: Colors.text.muted,
  },
  tabsContainer: {
    flex: 1,
    minHeight: 300,
  },
  tabBar: {
    backgroundColor: Colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.secondary,
    shadowOpacity: 0,
    elevation: 0,
    height: 44,
  },
  tabItem: {
    width: 'auto',
    paddingHorizontal: 16,
  },
  tabLabel: {
    fontSize: 15,
    fontWeight: '600',
    textTransform: 'none',
  },
  tabIndicator: {
    backgroundColor: Colors.text.primary,
  },
  tabContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
  },
  placeholderText: {
    fontSize: 16,
    color: Colors.text.muted,
  },
}); 