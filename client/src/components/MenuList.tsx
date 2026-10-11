import { MENU } from "../data";
import { PrintItem } from "./MenuItemRow";

function GetItem() {
  if (MENU.length === 0) {
    return <p>the Menu is empty</p>;
  } else {
    return (
      <>
        <ul className="list-group">
          {MENU.map((item, index) => (
            <li key={index} className="list-group-item">
              {PrintItem(item)}
            </li>
          ))}
        </ul>
      </>
    );
  }
}

export default GetItem;