
import { useEffect, useState } from "react";
import { Pedometer } from "expo-sensors";

export function useTodaySteps() {
  const [steps, setSteps] = useState(0);
  useEffect(() => {
    let sub: any;
    (async () => {
      const available = await Pedometer.isAvailableAsync();
      if (!available) return;
      sub = Pedometer.watchStepCount(result => setSteps(result.steps));
    })();
    return () => sub && sub.remove();
  }, []);
  return steps;
}
