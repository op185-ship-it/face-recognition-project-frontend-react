import { useEffect, useState } from "react";

function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000); // update every minute

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  const formattedDay = time.toLocaleDateString([], {
    weekday: "long"
  });

  return (
    <div className="m-auto ">
      <h2 className="stat-desc text-center font-semibold">{formattedTime}</h2>
      <p className="font-mono font-bold ">{formattedDay}</p>
    </div>
  );
}

export default LiveClock;