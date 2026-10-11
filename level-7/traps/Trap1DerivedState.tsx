import { useEffect, useState } from 'react';
import { ITEMS } from './fake-api';
import type { MenuItem } from './fake-api';

export function Trap1DerivedState() {
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState<MenuItem[]>(ITEMS);

  useEffect(() => {
    setVisible(ITEMS.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())));
  }, [query]);

  console.log(`[trap 1] render: query="${query}", results=${visible.length}`);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" />
      <p>{visible.length} results</p>
      <ul>
        {visible.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
