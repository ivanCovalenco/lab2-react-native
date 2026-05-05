import React from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet, FlatList } from 'react-native';
import { useApp } from '../context/AppContext';

export default function ResultScreen({ result, onRestart }) {
  const { currentUser, users } = useApp();
  const { winner, ranking, history } = result;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.user}>{currentUser}</Text>
      <Text style={styles.title}>🏆 Câștigător</Text>
      <View style={styles.winnerCard}>
        <Image source={{ uri: winner.image }} style={styles.winnerImg} resizeMode="contain" />
        <Text style={styles.winnerName}>{winner.name}</Text>
        <Text style={styles.winnerDesc}>{winner.description}</Text>
      </View>

      <Text style={styles.section}>Clasament final</Text>
      {ranking.map((entry, idx) => (
        <View key={entry.item.id} style={styles.rankRow}>
          <Text style={styles.rankPos}>#{idx + 1}</Text>
          <Image source={{ uri: entry.item.image }} style={styles.rankImg} resizeMode="contain" />
          <View style={{ flex: 1 }}>
            <Text style={styles.rankName}>{entry.item.name}</Text>
            <Text style={styles.rankSub}>Eliminat în runda {entry.round}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.section}>Istoricul selecțiilor</Text>
      {history.map((h, i) => (
        <View key={i} style={styles.histRow}>
          <Text style={styles.histRound}>R{h.round}</Text>
          <Text style={styles.histText}>
            <Text style={styles.histWin}>{h.winner.name}</Text>
            <Text style={styles.histVs}> &gt; </Text>
            <Text style={styles.histLose}>{h.loser.name}</Text>
          </Text>
        </View>
      ))}

      <Text style={styles.section}>Statistici utilizatori</Text>
      <FlatList
        data={Object.entries(users)}
        scrollEnabled={false}
        keyExtractor={([n]) => n}
        renderItem={({ item: [n, res] }) => (
          <View style={styles.userRow}>
            <Text style={styles.userName}>{n}</Text>
            <Text style={styles.userPick}>→ {res.winner.name}</Text>
          </View>
        )}
      />

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onRestart}
      >
        <Text style={styles.buttonText}>Începe din nou</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1e1e2e' },
  content: { padding: 20, paddingBottom: 40 },
  user: { color: '#7c7cf0', fontSize: 14, fontWeight: '700', textAlign: 'center' },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', textAlign: 'center', marginVertical: 12 },
  winnerCard: {
    backgroundColor: '#2a2a3e',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffd700',
    marginBottom: 16,
  },
  winnerImg: { width: 120, height: 120, marginBottom: 12 },
  winnerName: { color: '#ffd700', fontSize: 24, fontWeight: '800' },
  winnerDesc: { color: '#ddd', fontSize: 14, textAlign: 'center', marginTop: 8 },
  section: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 20, marginBottom: 8 },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a3e',
    padding: 10,
    borderRadius: 12,
    marginBottom: 6,
  },
  rankPos: { color: '#7c7cf0', fontSize: 18, fontWeight: '800', width: 36 },
  rankImg: { width: 40, height: 40, marginRight: 12 },
  rankName: { color: '#fff', fontSize: 16, fontWeight: '600' },
  rankSub: { color: '#888', fontSize: 12 },
  histRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  histRound: { color: '#7c7cf0', fontWeight: '700', width: 32 },
  histText: { color: '#fff', fontSize: 14 },
  histWin: { fontWeight: '700', color: '#7c7cf0' },
  histVs: { color: '#888' },
  histLose: { color: '#aaa', textDecorationLine: 'line-through' },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a3e',
  },
  userName: { color: '#fff', fontSize: 14 },
  userPick: { color: '#7c7cf0', fontSize: 14, fontWeight: '600' },
  button: {
    backgroundColor: '#7c7cf0',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonPressed: { backgroundColor: '#5a5acc' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
