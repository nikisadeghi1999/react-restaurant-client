import { useEffect, useState } from 'react';
import { fetchMenu } from './fake-api';
import type { MenuItem } from './fake-api';

export function Trap2InfiniteLoop() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [maxPrice, setMaxPrice] = useState(300);

  const options = { maxPrice };

  useEffect(() => {
    let ignore = false;
    fetchMenu(options).then((result) => {
      if (!ignore) setItems(result);
    });
    return () => {
      ignore = true;
    };
  }, [options]);

  return (
    <div>
      <label>
        Max price:{' '}
        <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
      </label>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} — {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
