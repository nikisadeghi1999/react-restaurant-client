// A fake slow server for the trap components. Do not change this file.

export interface MenuItem {
  id: number;
  name: string;
  price: number;
}

export const ITEMS: MenuItem[] = [
  { id: 1, name: 'Pizza', price: 250 },
  { id: 2, name: 'Burger', price: 180 },
  { id: 3, name: 'Pasta', price: 210 },
  { id: 4, name: 'Salad', price: 90 },
  { id: 5, name: 'Soup', price: 70 },
  { id: 6, name: 'Steak', price: 480 },
];

const created: MenuItem[] = [];
let calls = 0;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchMenu(options: { maxPrice: number }): Promise<MenuItem[]> {
  calls += 1;
  console.log(`[fake-api] #${calls} GET /menu?maxPrice=${options.maxPrice}`);
  await wait(300);
  return ITEMS.filter((item) => item.price <= options.maxPrice);
}

// Item 1 is deliberately much slower than the rest.
export async function fetchItem(id: number): Promise<MenuItem> {
  calls += 1;
  console.log(`[fake-api] #${calls} GET /menu/${id}`);
  await wait(id === 1 ? 2500 : 300);
  const item = ITEMS.find((i) => i.id === id);
  if (!item) throw new Error(`Menu item ${id} not found`);
  return item;
}

export async function createItem(name: string): Promise<MenuItem[]> {
  calls += 1;
  console.log(`[fake-api] #${calls} POST /menu { name: "${name}" }`);
  await wait(1500);
  created.push({ id: 100 + created.length, name, price: 100 });
  return [...created];
}
