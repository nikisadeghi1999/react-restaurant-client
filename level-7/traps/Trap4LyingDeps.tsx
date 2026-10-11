import { useEffect, useState } from 'react';
import { ITEMS, fetchItem } from './fake-api';
import type { MenuItem } from './fake-api';

function ItemDetails({ id }: { id: number }) {
  const [item, setItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchItem(id).then((result) => {
      if (!ignore) setItem(result);
    });
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!item) return <p>Loading…</p>;
  return (
    <p>
      #{item.id} {item.name} — {item.price}
    </p>
  );
}

export function Trap4LyingDeps() {
  const [selectedId, setSelectedId] = useState(2);

  return (
    <div>
      {ITEMS.map((item) => (
        <button key={item.id} onClick={() => setSelectedId(item.id)}>
          Item {item.id}
        </button>
      ))}
      <p>Selected: {selectedId}</p>
      <ItemDetails id={selectedId} />
    </div>
  );
}
