import React, { useState, useEffect } from "react";
import { MdOutlineTimer, MdAccessTimeFilled } from "react-icons/md";

const Timer = ({ defaultDate, bookingId , timeRemaining, setTimeRemaining }) => {
  // const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    if (!defaultDate || !bookingId) {
      console.error("Invalid defaultDate or bookingId:", { defaultDate, bookingId });
      return;
    }

    const defaultTime = new Date(defaultDate).getTime();
    const storedBookingId = localStorage.getItem("bookingId");
    const storedTargetTime = localStorage.getItem("targetTime");

    let targetTime;

    if (storedBookingId === bookingId && storedTargetTime) {
      // Use the stored target time if the bookingId matches
      targetTime = parseInt(storedTargetTime, 10);
    } else {
      // Reset target time if bookingId changes or no stored target time
      targetTime = defaultTime + 30 * 60 * 1000;
      localStorage.setItem("targetTime", targetTime);
      localStorage.setItem("bookingId", bookingId);
    }

    const currentTime = Date.now();
    const differenceInSeconds = Math.max(
      Math.floor((targetTime - currentTime) / 1000),
      0
    );

    setTimeRemaining(differenceInSeconds);

    const timer = setInterval(() => {
      const updatedTimeRemaining = Math.max(
        Math.floor((targetTime - Date.now()) / 1000),
        0
      );

      setTimeRemaining(updatedTimeRemaining);

      if (updatedTimeRemaining <= 0) {
        clearInterval(timer);
        localStorage.removeItem("targetTime");
        localStorage.removeItem("bookingId");
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [defaultDate, bookingId]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <div className="flex items-center flex-col gap-2">
      <p className="booking_time flex items-center gap-2 text-xs text-secondary capitalize">
        <span>
          <MdAccessTimeFilled />
        </span>
        <span>{new Date(defaultDate).toLocaleString()}</span>
      </p>
      <div className="flex items-center gap-2 md:gap-4 relative text-[#1A1B1A] text-xl md:text-3xl my-3 md:my-0 font-bold">
        <p className="flex items-center gap-2">
          <span>
            <MdOutlineTimer />
          </span>
          <span>
            {timeRemaining === 0 ? "Time's up!" : formatTime(timeRemaining)}
          </span>
        </p>
        <p className="absolute top-5 md:top-8 left-2 md:right-3 flex items-center text-xs justify-center gap-4 ml-5 md:ml-12 md:gap-8">
          <span>min</span>
          <span>sec</span>
        </p>
      </div>
    </div>
  );
};

export default Timer;
