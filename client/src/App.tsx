import MenuList from "./components/MenuList";
import { useState } from "react";
import { useEffect } from "react";
import { AddItemForm } from "./components/AddItemForm";
import type { MenuItem, SortMode, MenuState } from "./types";

function App() {
  //state for retry
  const [retryCount, setRetryCount] = useState(0);
  // state for status loading or ready or error
  const [menuState, setMenuState] = useState<MenuState>({ status: "loading" });

  // state for search
  const [query, setQuery] = useState("");

  // state sort items
  const [sortMode, setSortMode] = useState<SortMode>("none");

  //use effect level4
  useEffect(() => {
    let ignore = false;
    async function loadMenu() {
      try {
        const response = await fetch("/menu");
        if (!response.ok) {
          throw new Error("Failed to fetch menu data");
        }
        const data = await response.json();
        if (!ignore) {
          setMenuState({ status: "ready", items: data });
        }
      } catch (error) {
        console.log(error);
        if (!ignore) {
          setMenuState({
            status: "error",
            message: "Failed to fetch menu data",
          });
        }
      }
    }

    loadMenu();
    return () => {
      ignore = true;
    };
  }, [retryCount]);
  // add items and generate id
  function addMenuItem(item: { name: string; price: number }) {
    setMenuState((prevState) => {
      if (prevState.status !== "ready") {
        return prevState;
      }

      const maxId = prevState.items.reduce((accumulator, currentItem) => {
        return Math.max(accumulator, currentItem.id);
      }, 0);
      const newId = maxId + 1;
      return {
        status: "ready",
        items: [...prevState.items, { ...item, id: newId }],
      };
    });
  }
  //delete item
  function handleDeleteItem(id: number) {
    setMenuState((prevState) => {
      if (prevState.status !== "ready") {
        return prevState;
      }

      const updateItems = prevState.items.filter((item) => item.id !== id);

      return {
        status: "ready",
        items: updateItems,
      };
    });
  }
  //sort items
  function handleSort() {
    if (sortMode === "none") {
      setSortMode("asc");
    } else if (sortMode === "asc") {
      setSortMode("desc");
    } else {
      setSortMode("none");
    }
  }
  //search items and calculate average price
  let result: MenuItem[] = [];
  if (menuState.status === "ready") {
    result = menuState.items.filter((item) => {
      return item.name.toLowerCase().includes(query.trim().toLowerCase());
    });
  }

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

  const totalItems = menuState.status === "ready" ? menuState.items.length : 0;

  return (
    <>
      <h1>Menu List</h1>
      {menuState.status === "loading" ? (
        <p>menu is loading...</p>
      ) : menuState.status === "error" ? (
        <>
          <p>{menuState.message}</p>
          <button
            onClick={() => {
              setMenuState({ status: "loading" });
              setRetryCount((prev) => prev + 1);
            }}
          >
            Retry
          </button>
        </>
      ) : (
        <>
          <p>ready...</p>
          <AddItemForm onAdd={addMenuItem} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search menu"
          />
          <button onClick={handleSort}>
            {sortMode === "none"
              ? "Sort: None"
              : sortMode === "asc"
                ? "Sort: Cheapest First"
                : "Sort: Most Expensive First"}
          </button>
          <p>
            {resultCount} items out of {totalItems}
            {" · "}
            Average price: ${averagePrice.toFixed(2)}
          </p>
          {totalItems === 0 ? (
            <p>منو خالی است</p>
          ) : sortedItems.length === 0 ? (
            <p>چیزی با این نام پیدا نشد</p>
          ) : (
            <MenuList items={sortedItems} onDelete={handleDeleteItem} />
          )}
        </>
      )}
    </>
  );
}
export default App;
