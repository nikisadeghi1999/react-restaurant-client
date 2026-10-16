import type { MenuItem } from "../types";
import { PrintItem } from "./MenuItemRow";

interface MenuListProps {
  items: MenuItem[];
  onDelete: (id: number) => void;
}
function MenuList(props: MenuListProps) {
  if (props.items.length === 0) {
    return <p>منو خالی است</p>;
  }

  return (
    <ul className="list-group">
      {props.items.map((item) => (
        <PrintItem key={item.id} item={item} onDelete={props.onDelete} />
      ))}
    </ul>
  );
}

export default MenuList;
