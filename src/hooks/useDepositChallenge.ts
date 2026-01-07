import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "deposit-challenge";

interface ChallengeState {
  totalDeposits: number;
  completedDeposits: number[];
  challengeName: string;
  primaryColor: string;
  backgroundColor: string;
}

const defaultState: ChallengeState = {
  totalDeposits: 200,
  completedDeposits: [],
  challengeName: "Desafio dos",
  primaryColor: "220 70% 55%",
  backgroundColor: "220 80% 95%",
};

// Fórmula: soma de 1 até n = n * (n + 1) / 2
const calculateGoal = (n: number) => (n * (n + 1)) / 2;

const calculateAccumulated = (completed: number[]) => 
  completed.reduce((sum, num) => sum + num, 0);

export const useDepositChallenge = () => {
  const [state, setState] = useState<ChallengeState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...defaultState, ...parsed };
      } catch {
        return defaultState;
      }
    }
    return defaultState;
  });

  const completedSet = new Set(state.completedDeposits);
  const totalAccumulated = calculateAccumulated(state.completedDeposits);
  const goalAmount = calculateGoal(state.totalDeposits);
  const isCompleted = state.completedDeposits.length === state.totalDeposits;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Apply theme colors to CSS variables (keeps the whole layout in sync)
  useEffect(() => {
    const primary = state.primaryColor;
    const [h] = primary.split(" ");
    const background = state.backgroundColor || `${h} 30% 97%`;

    const root = document.documentElement;

    root.style.setProperty("--primary", primary);
    root.style.setProperty("--ring", primary);
    root.style.setProperty("--deposit-completed", primary);

    root.style.setProperty("--background", background);
    root.style.setProperty("--foreground", `${h} 50% 20%`);

    root.style.setProperty("--secondary", `${h} 40% 92%`);
    root.style.setProperty("--secondary-foreground", `${h} 50% 25%`);

    root.style.setProperty("--muted", `${h} 25% 94%`);
    root.style.setProperty("--muted-foreground", `${h} 20% 50%`);

    root.style.setProperty("--accent", `${h} 60% 88%`);
    root.style.setProperty("--accent-foreground", `${h} 60% 35%`);

    root.style.setProperty("--border", `${h} 30% 88%`);
    root.style.setProperty("--input", `${h} 30% 88%`);

    root.style.setProperty("--deposit-border", `${h} 30% 85%`);
  }, [state.primaryColor, state.backgroundColor]);

  const toggleDeposit = useCallback((deposit: number) => {
    setState((prev) => {
      const exists = prev.completedDeposits.includes(deposit);
      const newCompleted = exists
        ? prev.completedDeposits.filter((d) => d !== deposit)
        : [...prev.completedDeposits, deposit];
      return { ...prev, completedDeposits: newCompleted };
    });
  }, []);

  const updateSettings = useCallback((settings: {
    totalDeposits?: number;
    challengeName?: string;
    primaryColor?: string;
    backgroundColor?: string;
  }) => {
    setState((prev) => {
      const newTotalDeposits = settings.totalDeposits ?? prev.totalDeposits;
      const validCompleted = prev.completedDeposits.filter((d) => d <= newTotalDeposits);
      return {
        ...prev,
        ...settings,
        totalDeposits: newTotalDeposits,
        completedDeposits: validCompleted,
      };
    });
  }, []);

  const resetChallenge = useCallback(() => {
    setState((prev) => ({
      ...prev,
      completedDeposits: [],
    }));
  }, []);

  return {
    totalDeposits: state.totalDeposits,
    challengeName: state.challengeName,
    primaryColor: state.primaryColor,
    backgroundColor: state.backgroundColor,
    completedDeposits: completedSet,
    completedCount: state.completedDeposits.length,
    totalAccumulated,
    goalAmount,
    isCompleted,
    toggleDeposit,
    updateSettings,
    resetChallenge,
  };
};
