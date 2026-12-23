import { useSyncExternalStore } from "react";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import {
  getDaysUntilNext,
  getDueCases,
  getReviews,
  subscribeToReviews,
} from "./reviews";
import { getTrainerState, subscribeToTrainer } from "./trainerResults";

const readState = () => ({
  reviews: getReviews(),
  doneSteps: getProgress().doneSteps,
  results: getTrainerState().results,
});

export const readDueCases = () => getDueCases(readState());

// The cases to review today, and when to come back after that.
export const useReviews = () => {
  useSyncExternalStore(subscribeToReviews, getReviews);
  useSyncExternalStore(subscribeToProgress, getProgress);
  useSyncExternalStore(subscribeToTrainer, getTrainerState);
  const state = readState();
  return { due: getDueCases(state), next: getDaysUntilNext(state) };
};
