import React, { useState, useEffect } from 'react';

const Timer = () => {
  const [timeRemaining, setTimeRemaining] = useState(15 * 60); // Initial time in seconds
  const [timerExpired, setTimerExpired] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      // Decrement time remaining every second
      setTimeRemaining(prevTime => prevTime - 1);

      // Check if the timer has expired
      if (timeRemaining <= 0) {
        setTimerExpired(true);
        clearInterval(intervalId); // Stop the interval when the timer expires
      }
    }, 1000);

    // Cleanup the interval if the component unmounts or if the timer expires
    return () => clearInterval(intervalId);
  }, [timeRemaining]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ' '}${seconds}`;
  };

  return (
    <span>
      {timerExpired ? (
        "Time's up!"
      ) : (
      `${formatTime(timeRemaining)}`
      )}
    </span>
  );
};

export default Timer;
