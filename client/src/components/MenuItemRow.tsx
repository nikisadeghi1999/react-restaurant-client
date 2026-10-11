import type { MenuItem } from "../types";


interface MenuItemProps {
    item : MenuItem,
}

export default function MenuItemRow({item} : MenuItemProps){
    return <>
    <div>
        <h1>{item.name}</h1>
        <div>{item.price}</div>
    </div>
    </>
}