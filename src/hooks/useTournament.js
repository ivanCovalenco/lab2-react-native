import { useState, useMemo, useCallback, useEffect } from 'react';

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function useTournament(items) {
  const [round, setRound] = useState([]);
  const [winners, setWinners] = useState([]);
  const [pairIndex, setPairIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [ranking, setRanking] = useState([]);
  const [finished, setFinished] = useState(false);
  const [roundNumber, setRoundNumber] = useState(1);

  const reset = useCallback(() => {
    setRound(shuffle(items));
    setWinners([]);
    setPairIndex(0);
    setHistory([]);
    setRanking([]);
    setFinished(false);
    setRoundNumber(1);
  }, [items]);

  useEffect(() => {
    if (items && items.length) reset();
  }, [items, reset]);

  const currentPair = useMemo(() => {
    if (!round.length) return null;
    const a = round[pairIndex * 2];
    const b = round[pairIndex * 2 + 1];
    if (!a || !b) return null;
    return [a, b];
  }, [round, pairIndex]);

  const totalPairsInRound = Math.floor(round.length / 2);

  const choose = useCallback(
    (winner, loser) => {
      setHistory((h) => [
        ...h,
        { round: roundNumber, winner, loser },
      ]);
      const newWinners = [...winners, winner];
      const newRanking = [{ item: loser, round: roundNumber }, ...ranking];
      setRanking(newRanking);

      const nextPairIndex = pairIndex + 1;
      if (nextPairIndex >= totalPairsInRound) {
        if (newWinners.length === 1) {
          setRanking((r) => [{ item: winner, round: roundNumber + 1 }, ...newRanking]);
          setFinished(true);
          setWinners([]);
        } else {
          setRound(shuffle(newWinners));
          setWinners([]);
          setPairIndex(0);
          setRoundNumber((n) => n + 1);
        }
      } else {
        setWinners(newWinners);
        setPairIndex(nextPairIndex);
      }
    },
    [pairIndex, winners, ranking, totalPairsInRound, roundNumber]
  );

  return {
    currentPair,
    pairIndex,
    totalPairsInRound,
    roundNumber,
    history,
    ranking,
    finished,
    choose,
    reset,
  };
}
