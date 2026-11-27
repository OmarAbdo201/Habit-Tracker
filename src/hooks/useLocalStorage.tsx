import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T>(function () {
    const saved = localStorage.getItem(key);

    if (saved !== null) {
      return JSON.parse(saved) as T;
    }

    return initialValue;
  });

  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [key, value]
  );

  return [value, setValue] as const;
}
