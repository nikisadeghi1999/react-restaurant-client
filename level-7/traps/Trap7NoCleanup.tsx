import { useEffect, useState } from 'react';

let clocks = 0;

function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    clocks += 1;
    const clockId = clocks;
    setInterval(() => {
      console.log(`[trap 7] tick from clock #${clockId}`);
      setNow(new Date());
    }, 1000);
  }, []);

  return <p>{now.toLocaleTimeString()}</p>;
}

export function Trap7NoCleanup() {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>{visible ? 'Hide clock' : 'Show clock'}</button>
      {visible && <Clock />}
    </div>
  );
}
