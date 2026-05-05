import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ItemCard from '../components/ItemCard';
import useTournament from '../hooks/useTournament';
import { useApp } from '../context/AppContext';

export default function VoteScreen({ items, onFinish }) {
  const { currentUser, saveUserResult } = useApp();
  const t = useTournament(items);

  useEffect(() => {
    if (t.finished && t.ranking.length) {
      const winner = t.ranking[0].item;
      saveUserResult(currentUser, {
        winner,
        ranking: t.ranking,
        history: t.history,
      });
      onFinish({ winner, ranking: t.ranking, history: t.history });
    }
  }, [t.finished]);

  if (!t.currentPair) {
    return (
      <View style={styles.center}>
        <Text style={styles.loading}>Se încarcă...</Text>
      </View>
    );
  }

  const [a, b] = t.currentPair;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.user}>{currentUser}</Text>
        <Text style={styles.round}>Runda {t.roundNumber}</Text>
        <Text style={styles.progress}>
          Meciul {t.pairIndex + 1} / {t.totalPairsInRound}
        </Text>
      </View>
      <Text style={styles.question}>Care îți place mai mult?</Text>
      <View style={styles.pair}>
        <ItemCard item={a} onPress={() => t.choose(a, b)} />
        <View style={styles.vsContainer}>
          <Text style={styles.vs}>VS</Text>
        </View>
        <ItemCard item={b} onPress={() => t.choose(b, a)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fce8c4' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fce8c4' },
  loading: { color: '#5a3a1a', fontSize: 18 },
  header: { alignItems: 'center', marginBottom: 16 },
  user: { color: '#2196F3', fontSize: 14, fontWeight: '700' },
  round: { color: '#5a3a1a', fontSize: 22, fontWeight: '800', marginTop: 4 },
  progress: { color: '#7a5a3a', fontSize: 13, marginTop: 2 },
  question: { color: '#5a3a1a', fontSize: 18, textAlign: 'center', marginBottom: 16, fontWeight: '600' },
  pair: { flex: 1, justifyContent: 'center' },
  vsContainer: { alignItems: 'center', marginVertical: 4 },
  vs: { color: '#2196F3', fontSize: 22, fontWeight: '900' },
});
