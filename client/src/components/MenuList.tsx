import type { MenuItem } from "../types";
import { PrintItem } from "./MenuItemRow";

interface MenuListProps {
  items: MenuItem[];
  onDelete: (id: number) => void;
  deletingItemId: number | null;
  deleteError: {
    id: number;
    message: string;
  } | null;
}
function MenuList(props: MenuListProps) {
  if (props.items.length === 0) {
    return <p>منو خالی است</p>;
  }

  return (
    <ul className="list-group">
      {props.items.map((item) => (
        <PrintItem
          key={item.id}
          item={item}
          onDelete={props.onDelete}
          deletingItemId={props.deletingItemId}
          deleteError={props.deleteError}
        />
      ))}
    </ul>
  );
}

export default MenuList;
