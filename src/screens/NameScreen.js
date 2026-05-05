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
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>Introdu numele tău pentru a începe</Text>
      <TextInput
        style={styles.input}
        placeholder="Numele tău"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
        onSubmitEditing={start}
      />
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={start}
      >
        <Text style={styles.buttonText}>Începe clasamentul</Text>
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
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#1e1e2e' },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#aaa', textAlign: 'center', marginBottom: 24 },
  input: {
    backgroundColor: '#2a2a3e',
    color: '#fff',
    fontSize: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#3a3a5e',
  },
  button: {
    backgroundColor: '#7c7cf0',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonPressed: { backgroundColor: '#5a5acc' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  previous: { marginTop: 32, maxHeight: 240 },
  previousTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a3e',
  },
  userName: { color: '#fff', fontSize: 14 },
  userPick: { color: '#7c7cf0', fontSize: 14, fontWeight: '600' },
});
