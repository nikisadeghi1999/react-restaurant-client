import MenuList from "./components/MenuList";
import { MENU } from "./data";
import { useState } from "react";
import type { SortMode } from "./types";
import { AddItemForm } from "./components/AddItemForm";

function App() {
  // state for search
  const [query, setQuery] = useState("");

  // state sort items
  const [sortMode, setSortMode] = useState<SortMode>("none");

  // state for add and delete
  const [items, setItems] = useState(MENU);

  // recieve foodname and price from form
  function addMenuItem(item: { name: string; price: number }) {
    setItems((prevItems) => {
      const maxId = prevItems.reduce((accumulator, currentItem) => {
        return Math.max(accumulator, currentItem.id);
      }, 0);
      const newId = maxId + 1;
      return [...prevItems, { ...item, id: newId }];
    });
  }
  function handleDeleteItem(id: number) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }
  function handleSort() {
    if (sortMode === "none") {
      setSortMode("asc");
    } else if (sortMode === "asc") {
      setSortMode("desc");
    } else {
      setSortMode("none");
    }
  }
  const result = items.filter((item) => {
    return item.name.toLowerCase().includes(query.trim().toLowerCase());
  });
  const sortedItems = [...result];
  if (sortMode === "asc") {
    sortedItems.sort((a, b) => a.price - b.price);
  } else if (sortMode === "desc") {
    sortedItems.sort((a, b) => b.price - a.price);
  }
  const resultCount = result.length;
  const totalPrice = result.reduce((total, item) => {
    return total + item.price;
  }, 0);
  const averagePrice = resultCount > 0 ? totalPrice / resultCount : 0;
  return (
    <>
      <h1>Menu List</h1>
      <AddItemForm onAdd={addMenuItem} />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search menu..."
      />
      <button onClick={handleSort}>
        {sortMode === "none"
          ? "Sort: None"
          : sortMode === "asc"
            ? "Sort: Cheapest First"
            : "Sort: Most Expensive First"}
      </button>
      <p>
        {resultCount} items out of {items.length}
        {" · "}
        Average price: ${averagePrice.toFixed(2)}
      </p>

      {items.length === 0 ? (
        <p>منو خالی است</p>
      ) : sortedItems.length === 0 ? (
        <p>چیزی با این نام پیدا نشد</p>
      ) : (
        <MenuList items={sortedItems} onDelete={handleDeleteItem} />
      )}
    </>
  );
}
export default App;
