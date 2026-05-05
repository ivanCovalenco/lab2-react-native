import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import data from './assets/data.json';
import { AppProvider } from './src/context/AppContext';
import NameScreen from './src/screens/NameScreen';
import VoteScreen from './src/screens/VoteScreen';
import ResultScreen from './src/screens/ResultScreen';

export default function App() {
  const [stage, setStage] = useState('name');
  const [result, setResult] = useState(null);

  return (
    <AppProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar style="light" />
        {stage === 'name' && (
          <NameScreen title={data.title} onStart={() => setStage('vote')} />
        )}
        {stage === 'vote' && (
          <VoteScreen
            items={data.items}
            onFinish={(r) => {
              setResult(r);
              setStage('result');
            }}
          />
        )}
        {stage === 'result' && result && (
          <ResultScreen
            result={result}
            onRestart={() => {
              setResult(null);
              setStage('name');
            }}
          />
        )}
      </SafeAreaView>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1e1e2e' },
});
