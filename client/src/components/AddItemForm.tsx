import type { MenuItem } from "../types";
import { useRef, useState, useId } from "react";
export function AddItemForm(props: {
  onAdd: (item: Omit<MenuItem, "id">) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
  }
  function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPrice(e.target.value);
  }
  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      if (name.trim() === "") {
        setErrorMessage("name is required");
        return;
      }
      if (price.trim() === "" || isNaN(Number(price)) || Number(price) <= 0) {
        setErrorMessage("price must be a positive number");
        return;
      }
      const newItem: Omit<MenuItem, "id"> = {
        name: name.trim(),
        price: Number(price),
      };

      await props.onAdd(newItem);
      setName("");
      setPrice("");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("خطای غیرمنتظره‌ای رخ داد");
      }
    } finally {
      setIsSubmitting(false);
    }

    nameInputRef.current?.focus();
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
        {errorMessage !== "" && <p>{errorMessage}</p>}
        <button type="submit" disabled={isSubmitting}>
          Add Item
        </button>
      </form>
    </>
  );
}
