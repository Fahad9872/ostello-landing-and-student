import React, { useEffect, useState } from 'react';

const Timer = ({ duration }) => {
  const [secondsLeft, setSecondsLeft] = useState(duration * 60);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const isRed = secondsLeft < 15 * 60;

  const format = (value) => value.toString().padStart(2, '0');

  return (
    <div className={`text-xl font-semibold ${isRed ? 'text-red-600' : 'text-gray-800'}`}>
      {format(hours)}:{format(minutes)}:{format(seconds)}
    </div>
  );
};

export default Timer;
