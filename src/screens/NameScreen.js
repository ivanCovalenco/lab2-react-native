import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, FlatList } from 'react-native';
import { useApp } from '../context/AppContext';

export default function NameScreen({ onStart, title }) {
  const { users, setCurrentUser } = useApp();
  const [name, setName] = useState('');

  const start = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCurrentUser(trimmed);
    onStart();
  };

  const previous = Object.entries(users);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Let's find{'\n'}your favourite{'\n'}language!</Text>
      <Text style={styles.subtitle}>But first, please tell me your name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        onSubmitEditing={start}
        autoCapitalize="words"
      />
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={start}
      >
        <Text style={styles.buttonText}>START</Text>
      </Pressable>

      {previous.length > 0 && (
        <View style={styles.previous}>
          <Text style={styles.previousTitle}>Selecții salvate</Text>
          <FlatList
            data={previous}
            keyExtractor={([n]) => n}
            renderItem={({ item: [n, res] }) => (
              <View style={styles.userRow}>
                <Text style={styles.userName}>{n}</Text>
                <Text style={styles.userPick}>→ {res.winner.name}</Text>
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 28, justifyContent: 'center', backgroundColor: '#fce8c4' },
  title: {
    fontSize: 38,
    fontWeight: '800',
    color: '#5a3a1a',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 44,
  },
  subtitle: { fontSize: 16, color: '#5a3a1a', textAlign: 'center', marginBottom: 36 },
  input: {
    color: '#5a3a1a',
    fontSize: 20,
    paddingVertical: 8,
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#5a3a1a',
    textAlign: 'center',
    alignSelf: 'center',
    width: '60%',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonPressed: { backgroundColor: '#1976D2' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 2 },
  previous: { marginTop: 32, maxHeight: 200 },
  previousTitle: { color: '#5a3a1a', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0c890',
  },
  userName: { color: '#5a3a1a', fontSize: 14 },
  userPick: { color: '#2196F3', fontSize: 14, fontWeight: '600' },
});
