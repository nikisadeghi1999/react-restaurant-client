import { useEffect, useState } from 'react';
import { ITEMS, fetchItem } from './fake-api';
import type { MenuItem } from './fake-api';

export function Trap5Race() {
  const [selectedId, setSelectedId] = useState(2);
  const [item, setItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    fetchItem(selectedId).then((result) => {
      setItem(result);
    });
  }, [selectedId]);

  return (
    <div>
      {ITEMS.map((i) => (
        <button key={i.id} onClick={() => setSelectedId(i.id)}>
          Item {i.id}
        </button>
      ))}
      <p>Selected: {selectedId}</p>
      {item ? (
        <p>
          Showing: #{item.id} {item.name} — {item.price}
        </p>
      ) : (
        <p>Loading…</p>
      )}
    </div>
  );
}
