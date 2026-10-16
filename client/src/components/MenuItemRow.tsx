import type { MenuItem } from "../types";

export function PrintItem(props: {
  item: MenuItem;
  onDelete: (id: number) => void;
}) {
  return (
    <li>
      name:{props.item.name},price:{props.item.price}
      <button onClick={() => props.onDelete(props.item.id)}>Delete</button>
    </li>
  );
}
