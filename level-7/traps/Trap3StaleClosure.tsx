import { useEffect, useState } from 'react';

export function Trap3StaleClosure() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(seconds + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return <p>Kitchen has been open for {seconds} seconds</p>;
}
