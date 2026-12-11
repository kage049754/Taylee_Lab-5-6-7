// =====================================================================
// Laboratory 7: React Native (Expo) Input and Interaction Components
// Name   : Henry Taylee
// File   : App.js
//
// Features
//   1. TextInput for name + live greeting        (useState)
//   2. TextInput for age (placeholder, numeric, secureTextEntry demo)
//   3. Counter with Button  -  /  +
//   4. Pressable with pressed-state colour, resets counter
//   5. Switch toggling dark mode
//   6. Alert.alert() with title, message and OK button
//   7. FlatList of five favourite foods (renderItem + keyExtractor)
//
// All components live inside ListHeaderComponent so the whole screen
// scrolls as one list (avoids the FlatList-inside-ScrollView warning).
// =====================================================================

import { useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
} from 'react-native';

const FAVORITE_FOODS = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Pancit Canton' },
  { id: '4', name: 'Lechon Kawali' },
  { id: '5', name: 'Halo-halo' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // Colours follow the dark-mode switch.
  const theme = darkMode
    ? { bg: '#12161c', card: '#1d242e', text: '#f2f5f9', sub: '#9aa7b6', input: '#2a3340' }
    : { bg: '#f4f6f8', card: '#ffffff', text: '#1e2732', sub: '#5a6674', input: '#eef1f5' };

  const showAlert = () => {
    Alert.alert(
      'Laboratory 7',
      `Alert works. Current count: ${count}. Typed name: ${name || '(empty)'}.`,
      [{ text: 'OK' }]
    );
  };

  const header = (
    <View>
      {/* ---------------- 1. NAME INPUT ---------------- */}
      <Text style={[styles.label, { color: theme.text }]}>Your name</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.input, color: theme.text }]}
        value={name}
        onChangeText={setName}
        placeholder="Type your name"
        placeholderTextColor={theme.sub}
        autoCapitalize="words"
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name || 'stranger'}!
      </Text>

      {/* ---------------- 2. AGE INPUT ---------------- */}
      <Text style={[styles.label, { color: theme.text }]}>Your age</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.input, color: theme.text }]}
        value={age}
        onChangeText={setAge}
        placeholder="Type your age"
        placeholderTextColor={theme.sub}
        keyboardType="numeric"
        maxLength={3}
      />

      {/* ---------------- 3. COUNTER WITH BUTTON ---------------- */}
      <Text style={[styles.label, { color: theme.text }]}>Counter</Text>
      <View style={styles.counterRow}>
        <View style={styles.buttonBox}>
          <Button title="-" onPress={() => setCount((c) => c - 1)} color="#e07a5f" />
        </View>
        <Text style={[styles.countText, { color: theme.text }]}>{count}</Text>
        <View style={styles.buttonBox}>
          <Button title="+" onPress={() => setCount((c) => c + 1)} color="#2a9d8f" />
        </View>
      </View>

      {/* ---------------- 4. PRESSABLE ---------------- */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? '#264653' : '#e76f51' },
        ]}
      >
        {({ pressed }) => (
          <Text style={styles.pressableText}>
            {pressed ? 'Let go to reset…' : 'PRESS AND HOLD TO RESET'}
          </Text>
        )}
      </Pressable>

      {/* ---------------- 5. SWITCH ---------------- */}
      <View style={styles.switchRow}>
        <Text style={[styles.label, { color: theme.text, marginTop: 0 }]}>
          Dark Mode
        </Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* ---------------- 6. ALERT ---------------- */}
      <Pressable
        onPress={showAlert}
        style={({ pressed }) => [
          styles.alertButton,
          { backgroundColor: pressed ? '#1b5e57' : '#0f766e' },
        ]}
      >
        <Text style={styles.pressableText}>SHOW ALERT</Text>
      </Pressable>

      {/* ---------------- 7. FLATLIST HEADING ---------------- */}
      <Text style={[styles.listTitle, { color: theme.text }]}>
        My 5 Favourite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
        <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
        <FlatList
          data={FAVORITE_FOODS}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={header}
          contentContainerStyle={styles.listContent}
          renderItem={({ item, index }) => (
            <View style={[styles.foodRow, { backgroundColor: theme.card }]}>
              <Text style={[styles.foodIndex, { color: theme.sub }]}>
                {index + 1}
              </Text>
              <Text style={[styles.foodName, { color: theme.text }]}>
                {item.name}
              </Text>
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  buttonBox: {
    width: 80,
  },
  countText: {
    fontSize: 28,
    fontWeight: '700',
    minWidth: 70,
    textAlign: 'center',
  },
  pressable: {
    marginTop: 12,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  alertButton: {
    marginTop: 18,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  pressableText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.4,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 26,
    marginBottom: 8,
  },
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  foodIndex: {
    fontSize: 14,
    fontWeight: '700',
    width: 24,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '600',
  },
});
