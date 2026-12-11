// =====================================================================
// Laboratory 6: React Native (Expo) Layout and Display Components
// Name   : Henry Taylee
// File   : App.js
// Screen : Profile card
//   header  -> View + Image (local) + Text
//   body    -> ScrollView with long bio, online Image, hobbies
//   footer  -> View + Text, stays at the bottom
// =====================================================================

import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
} from 'react-native';

// Local image: profile.png must live in the assets folder.
const PROFILE = require('./assets/profile.png');

// Online image: must have an explicit width and height.
const ONLINE_IMAGE = 'https://picsum.photos/id/1015/600/300';

const HOBBIES = [
  'Reading sci-fi novels',
  'Playing basketball',
  'Building small React apps',
  'Watching documentaries',
  'Learning MongoDB',
];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#1e3a5f" />

        {/* ---------------- HEADER ---------------- */}
        <View style={styles.header}>
          <Image source={PROFILE} style={styles.avatar} />
          <View style={styles.headerText}>
            <Text style={styles.name}>Henry Taylee</Text>
            <Text style={styles.course}>BSIT — 3rd Year</Text>
          </View>
        </View>

        {/* ---------------- BODY ---------------- */}
        <View style={styles.body}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.bio}>
              I am an Information Technology student who enjoys turning ideas
              into working software. I started with plain HTML and CSS, moved on
              to JavaScript and Vite, and I am now learning how to build mobile
              applications with React Native and how to model data with MongoDB.
              {'\n\n'}
              Most of my practice comes from laboratory activities: recreating
              layouts, wiring up state, and debugging whatever breaks along the
              way. I like the moment when a screen that looked like a blank white
              page finally becomes something a person can actually use.
              {'\n\n'}
              Outside of class I spend time reading, playing basketball with
              friends, and picking apart small apps to see how they were built.
              My goal this semester is to become comfortable enough with React
              Native to publish one small app of my own.
            </Text>

            <Text style={styles.sectionTitle}>Campus</Text>
            <Image source={{ uri: ONLINE_IMAGE }} style={styles.onlineImage} />

            <Text style={styles.sectionTitle}>Hobbies</Text>
            {HOBBIES.map((hobby) => (
              <View key={hobby} style={styles.hobbyRow}>
                <View style={styles.bullet} />
                <Text style={styles.hobbyText}>{hobby}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ---------------- FOOTER ---------------- */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Laboratory 6 — Layout and Display Components
          </Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f6f8',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#1e3a5f',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: '#ffffff',
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  name: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
  },
  course: {
    color: '#a9c4e0',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },

  body: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1e3a5f',
    marginTop: 8,
    marginBottom: 10,
  },
  bio: {
    fontSize: 14,
    lineHeight: 22,
    color: '#3b4450',
    marginBottom: 16,
  },
  onlineImage: {
    width: '100%',
    height: 170,
    borderRadius: 14,
    marginBottom: 16,
  },
  hobbyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e07a5f',
    marginRight: 10,
  },
  hobbyText: {
    fontSize: 14,
    color: '#3b4450',
  },

  footer: {
    backgroundColor: '#1e3a5f',
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    color: '#c9d8e8',
    fontSize: 12,
    fontWeight: '500',
  },
});
