import { useState, useRef, useCallback, useEffect } from "react";

interface UseTimerProps {
  initialSeconds: number;
  onFinish?: () => void;
  autoStart?: boolean;
}

export const useTimer = ({ initialSeconds, onFinish, autoStart = false }: UseTimerProps) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
  }, []);

  const start = useCallback(() => {
    if (isFinished) return;
    setIsRunning(true);
  }, [isFinished]);

  const reset = useCallback(() => {
    stop();
    setSeconds(initialSeconds);
    setIsFinished(false);
  }, [initialSeconds, stop]);

  const pause = useCallback(() => {
    stop();
  }, [stop]);

  useEffect(() => {
    if (isRunning && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            stop();
            setIsFinished(true);
            onFinish?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, seconds > 0]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  return { seconds, isRunning, isFinished, start, pause, stop, reset, formatted: formatTime(seconds) };
};
