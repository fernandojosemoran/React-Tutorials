import { useRef, useEffect } from 'react';

// eslint-disable-next-line no-unused-vars
type UseDebounceReturn = { debounce: (callback: () => void) => void };

const useDebounce = ({ delay }: { delay: number }): UseDebounceReturn => {
  const timeOutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return (): void => {
      if (timeOutRef.current) clearTimeout(timeOutRef.current);
    };
  }, []);

  const debounce = (callback: () => void): void => {
    if (timeOutRef.current) clearTimeout(timeOutRef.current);

    const newTimeOut = setTimeout(callback, delay);

    timeOutRef.current = newTimeOut;
  };

  return { debounce };
};

export default useDebounce;
