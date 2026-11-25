import { useEffect, useState } from "react";

// Matches the legacy Material-UI `transitions.duration.standard`.
const FULL_SCREEN_TRANSITION_MS = 300;

export const useDelayedState = (state: boolean) => {
  const [delayedState, setDelayedState] = useState(state);

  useEffect(() => {
    const delay = state ? 0 : FULL_SCREEN_TRANSITION_MS;
    const timeout = setTimeout(() => {
      setDelayedState(state);
    }, delay);

    return () => {
      clearTimeout(timeout);
    };
  }, [state]);

  return { delayedState, duration: FULL_SCREEN_TRANSITION_MS };
};
