import MenuList from "./components/MenuList";
import { useState, useEffect } from "react";
import { AddItemForm } from "./components/AddItemForm";
import type { MenuItem, SortMode, MenuState } from "./types";

function App() {
  // State for retry
  const [retryCount, setRetryCount] = useState(0);

  // State for loading, ready, or error
  const [menuState, setMenuState] = useState<MenuState>({
    status: "loading",
  });

  // State for search
  const [query, setQuery] = useState("");

  // State for sorting
  const [sortMode, setSortMode] = useState<SortMode>("none");

  // State for delete error
  const [deleteError, setDeleteError] = useState<{
    id: number;
    message: string;
  } | null>(null);

  // State for the item currently being deleted
  const [deletingItemId, setDeletingItemId] = useState<number | null>(null);

  // Fetch menu from the server
  useEffect(() => {
    let ignore = false;

    async function loadMenu() {
      try {
        const response = await fetch("/menu");

        if (!response.ok) {
          throw new Error("Failed to fetch menu data");
        }

        const data: MenuItem[] = await response.json();

        if (!ignore) {
          setMenuState({
            status: "ready",
            items: data,
          });
        }
      } catch (error) {
        console.error(error);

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

  // Add item: send POST request to the server
  async function addMenuItem(item: { name: string; price: number }) {
    let response: Response;

    try {
      response = await fetch("/menu", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(item),
      });
    } catch {
      throw new Error("ارتباط با سرور برقرار نشد");
    }

    // Handle unsuccessful responses
    if (!response.ok) {
      if (
        response.status === 502 ||
        response.status === 503 ||
        response.status === 504
      ) {
        throw new Error("ارتباط با سرور برقرار نشد");
      }

      let errorMessage = "ارتباط با سرور برقرار نشد";

      try {
        const data = await response.json();

        if (typeof data?.error?.message === "string") {
          errorMessage = data.error.message;
        }
      } catch {
        // Keep the generic message if the response is not valid JSON
      }

      throw new Error(errorMessage);
    }

    // Read the successfully created item
    const newItem: MenuItem = await response.json();

    // Add the new item to the menu
    setMenuState((prevState) => {
      if (prevState.status !== "ready") {
        return prevState;
      }

      return {
        status: "ready",
        items: [...prevState.items, newItem],
      };
    });
  }

  // Delete item: send DELETE request to the server
  async function handleDeleteItem(id: number) {
    setDeleteError(null);
    setDeletingItemId(id);

    try {
      const response = await fetch(`/menu/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        if (
          response.status === 502 ||
          response.status === 503 ||
          response.status === 504
        ) {
          throw new Error("ارتباط با سرور برقرار نشد");
        }

        let errorMessage = "ارتباط با سرور برقرار نشد";

        try {
          const data = await response.json();

          if (typeof data?.error?.message === "string") {
            errorMessage = data.error.message;
          }
        } catch {
          // Keep the generic message if the response is not valid JSON
        }

        throw new Error(errorMessage);
      }

      // DELETE success may return 204 No Content
      setMenuState((prevState) => {
        if (prevState.status !== "ready") {
          return prevState;
        }

        return {
          status: "ready",
          items: prevState.items.filter((item) => item.id !== id),
        };
      });
    } catch (error) {
      if (error instanceof Error) {
        setDeleteError({
          id,
          message: error.message,
        });
      } else {
        setDeleteError({
          id,
          message: "خطای غیرمنتظره‌ای رخ داد",
        });
      }
    } finally {
      setDeletingItemId(null);
    }
  }

  // Change sorting mode
  function handleSort() {
    if (sortMode === "none") {
      setSortMode("asc");
    } else if (sortMode === "asc") {
      setSortMode("desc");
    } else {
      setSortMode("none");
    }
  }

  // Search menu items
  let result: MenuItem[] = [];

  if (menuState.status === "ready") {
    result = menuState.items.filter((item) => {
      return item.name.toLowerCase().includes(query.trim().toLowerCase());
    });
  }

  // Sort filtered results
  const sortedItems = [...result];

  if (sortMode === "asc") {
    sortedItems.sort((a, b) => a.price - b.price);
  } else if (sortMode === "desc") {
    sortedItems.sort((a, b) => b.price - a.price);
  }

  // Calculate result count and average price
  const resultCount = result.length;

  const totalPrice = result.reduce((total, item) => {
    return total + item.price;
  }, 0);

  const averagePrice = resultCount > 0 ? totalPrice / resultCount : 0;

  const totalItems = menuState.status === "ready" ? menuState.items.length : 0;

  return (
    <main className="mx-auto max-w-4xl p-6 text-left">
      {" "}
      <h1 className="text-3xl font-bold text-blue-600 ">Menu List</h1>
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

          <p className="my-4 rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-600">
            {resultCount} items out of {totalItems}
            {" · "}
            Average price: ${averagePrice.toFixed(2)}
          </p>

          {totalItems === 0 ? (
            <p>منو خالی است</p>
          ) : sortedItems.length === 0 ? (
            <p>چیزی با این نام پیدا نشد</p>
          ) : (
            <MenuList
              items={sortedItems}
              onDelete={handleDeleteItem}
              deletingItemId={deletingItemId}
              deleteError={deleteError}
            />
          )}
        </>
      )}
    </main>
  );
}

export default App;
