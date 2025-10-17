import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Cleanup when the component unmounts
    return () => clearInterval(timer);
  }, []); // empty array = run once

  return (
    <div style={{ margin: 20, fontSize: 24 }}>
      🕒 {time}
    </div>
  );
}
