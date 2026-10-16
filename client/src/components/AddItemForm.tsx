import type { MenuItem } from "../types";
import { useRef, useState, useId } from "react";
export function AddItemForm(props: {
  onAdd: (item: Omit<MenuItem, "id">) => void;
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
  }
  function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPrice(e.target.value);
  }
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newItem: Omit<MenuItem, "id"> = {
      name: name.trim(),
      price: parseFloat(price),
    };
    props.onAdd(newItem);
    setName("");
    setPrice("");
    nameInputRef.current?.focus();
  };
  const validateForm = () => {
    if (name.trim() === "") {
      alert("name is required");
      return false;
    } else if (
      price.trim() === "" ||
      isNaN(parseFloat(price)) ||
      parseFloat(price) <= 0
    ) {
      alert("price must be a positive number");
      return false;
    }

    return true;
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor={`foodname-${id}`}>foodname</label>
        <input
          type="text"
          id={`foodname-${id}`}
          value={name}
          ref={nameInputRef}
          onChange={handleNameChange}
        />
        <br />
        <label htmlFor={`price-${id}`}>price</label>
        <input
          type="text"
          id={`price-${id}`}
          value={price}
          onChange={handlePriceChange}
        />
        <br />
        <button type="submit">Add Item</button>
      </form>
    </>
  );
}
