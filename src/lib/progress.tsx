"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export interface ProgressState {
  mastered: string[];
  lessonChecks: Record<string, Record<number, number>>;
  bestScore: number | null;
  lastScore: number | null;
}

const DEFAULT_STATE: ProgressState = {
  mastered: [],
  lessonChecks: {},
  bestScore: null,
  lastScore: null,
};

const STORAGE_KEY = "cProgLabStudioV1";

let cachedRaw: string | null = null;
let cachedSnapshot: ProgressState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getSnapshot(): ProgressState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = DEFAULT_STATE;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    cachedSnapshot = {
      mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
      lessonChecks: parsed.lessonChecks ?? {},
      bestScore: typeof parsed.bestScore === "number" ? parsed.bestScore : null,
      lastScore: typeof parsed.lastScore === "number" ? parsed.lastScore : null,
    };
    return cachedSnapshot;
  } catch {
    return DEFAULT_STATE;
  }
}

function getServerSnapshot(): ProgressState {
  return DEFAULT_STATE;
}

function writeStore(next: ProgressState) {
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedSnapshot = next;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    }
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((fn) => fn());
}

const subscribeHydration = () => () => {};

interface ProgressContextValue {
  state: ProgressState;
  hydrated: boolean;
  recordLessonAnswer: (
    topicId: string,
    questionIdx: number,
    choiceIdx: number,
    totalQuestions: number,
    correctMap: number[]
  ) => void;
  recordAssessmentScore: (score: number) => void;
  resetAssessment: () => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const recordLessonAnswer = (
    topicId: string,
    questionIdx: number,
    choiceIdx: number,
    totalQuestions: number,
    correctMap: number[]
  ) => {
    const prevTopic = state.lessonChecks[topicId] ?? {};
    const updatedTopic = { ...prevTopic, [questionIdx]: choiceIdx };
    const updatedChecks = { ...state.lessonChecks, [topicId]: updatedTopic };

    const allAnswered = Object.keys(updatedTopic).length === totalQuestions;
    const allCorrect =
      allAnswered &&
      correctMap.every((ans, idx) => updatedTopic[idx] === ans);

    const nextMastered = allCorrect
      ? Array.from(new Set([...state.mastered, topicId]))
      : state.mastered.filter((id) => id !== topicId);

    writeStore({
      ...state,
      lessonChecks: updatedChecks,
      mastered: nextMastered,
    });
  };

  const recordAssessmentScore = (score: number) => {
    const nextBest =
      state.bestScore === null ? score : Math.max(state.bestScore, score);
    writeStore({
      ...state,
      lastScore: score,
      bestScore: nextBest,
    });
  };

  const resetAssessment = () => {
    writeStore({
      ...state,
      lastScore: null,
    });
  };

  const resetAllProgress = () => {
    writeStore(DEFAULT_STATE);
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        hydrated,
        recordLessonAnswer,
        recordAssessmentScore,
        resetAssessment,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return ctx;
}
