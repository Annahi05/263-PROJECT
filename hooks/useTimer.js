//This is a custom hook that counts down the study time when the user click on the button
//Here, time is tracked by seconds, pauses and starts timer, and tracks active/inactive states to add xp based on the time left

import { useState, useEffect, useRef } from "react";

export const useTimer = (user, studyMinutes, complete, addXP) => {
  const [timeLeft, setTimeLeft] = useState(studyMinutes * 60);
  const [active, setActive] = useState(false);
  const intervalRef = useRef(null);
  const minsPassed = useRef(0);

  const startTime = () => {
    setTimeLeft(studyMinutes * 60);
    setActive(true);
    minsPassed.current = 0;
  };

  const pauseTime = () => {
    setActive(false);
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    if (!active) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;

        const minsFinish = Math.floor(
          (studyMinutes * 60 - newTime) / 60
        );

        if (minsFinish > minsPassed.current) {
          minsPassed.current = minsFinish;
          if (addXP) addXP(1);
        }

        if (newTime <= 0) {
          clearInterval(intervalRef.current);
          setActive(false);
          if (complete) complete();
          return 0;
        }

        return newTime;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [active, studyMinutes, addXP, complete]);

  return {
    timeLeft,
    active,
    startTime,
    pauseTime
  };
};