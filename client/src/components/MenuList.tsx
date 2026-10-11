import MenuItemRow from './MenuItemRow'
import type { MenuItem } from '../types';

interface MenuListProps {
  items: MenuItem[];
}

export function MenuList({items}: MenuListProps){
  if (items.length === 0) {
    return <p>منو خالی است</p>;
  }

  return (
    <>
      {items.map((item) => (
        <MenuItemRow key={item.id} item={item} />
      ))}
    </>
  );
}