import type { MenuItem } from "../types";

export function PrintItem(props: {
  item: MenuItem;
  onDelete: (id: number) => void;
  deletingItemId: number | null;
  deleteError: {
    id: number;
    message: string;
  } | null;
}) {
  return (
    <li className="mb-3 flex items-center gap-3">
      <div className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-3">
        name: {props.item.name}, price: {props.item.price}
      </div>

      <button
        className="delete-button"
        onClick={() => props.onDelete(props.item.id)}
        disabled={props.item.id === props.deletingItemId}
      >
        Delete
      </button>

      {props.deleteError?.id === props.item.id && (
        <p>{props.deleteError.message}</p>
      )}
    </li>
  );
}
