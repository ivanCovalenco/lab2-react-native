import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import getImage from '../imageMap';

export default function ItemCard({ item, onPress }) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      <Image source={getImage(item.image)} style={styles.image} resizeMode="contain" />
      <Text style={styles.name}>{item.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff5e0',
    borderRadius: 12,
    padding: 16,
    margin: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    borderWidth: 2,
    borderColor: '#e0c890',
  },
  pressed: {
    backgroundColor: '#ffe9bf',
    borderColor: '#2196F3',
    transform: [{ scale: 0.97 }],
  },
  image: { width: 100, height: 100, marginBottom: 12 },
  name: {
    color: '#5a3a1a',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
});
