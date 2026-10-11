import type { MenuItem } from "../types";

export function PrintItem(item: MenuItem) {
  return (
    <div>
      name: {item.name}, price: {item.price.toLocaleString()}
    </div>
  );
}