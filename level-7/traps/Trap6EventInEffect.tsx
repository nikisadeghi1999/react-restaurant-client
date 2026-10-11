import { useEffect, useState } from 'react';
import { createItem } from './fake-api';
import type { MenuItem } from './fake-api';

export function Trap6EventInEffect() {
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [items, setItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    if (!submitted) return;
    createItem(name).then((result) => {
      setItems(result);
      setSubmitted(false);
    });
  }, [submitted, name]);

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <button onClick={() => setSubmitted(true)}>Add</button>
      {submitted && <span> Saving…</span>}
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
