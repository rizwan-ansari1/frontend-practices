import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchProducts, addProduct } from "./productsSlice";
import { addToCart } from "../cart/cartSlice";
import type { FormEvent } from "react";

interface Props {
  onShowReviews: (id: number) => void;
}

export default function Products({ onShowReviews }: Props) {
  const dispatch = useAppDispatch();
  const { items, status, error, addingTitle } = useAppSelector(
    (state) => state.products,
  );

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    setFormError("");
    try {
      await dispatch(
        addProduct({ title: title.trim(), price: Number(price) || 0 }),
      ).unwrap();

      setTitle("");
      setPrice("");
    } catch (err) {
      setFormError(typeof err === "string" ? err : "Could not add product");
    }
  }

  return (
    <section className="box">
      <h2>Products</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
        />
        <button disabled={addingTitle !== null}>Add Product</button>
      </form>
      {addingTitle && <p>Saving {addingTitle}...</p>}
      {formError && <p className="error">{formError}</p>}

      {status === "pending" && <p>Loading products...</p>}
      {status === "rejected" && (
        <div className="error">
          <p>{error}</p>
          <button onClick={() => dispatch(fetchProducts())}>Retry</button>
        </div>
      )}
      <ul>
        {items.map((product) => (
          <li key={product.id} className="row">
            <span>
              {product.title} ${product.price.toFixed(2)}
            </span>
            <span>
              <button onClick={() => dispatch(addToCart(product))}>Add</button>
              {!product.isLocal && (
                <button onClick={() => onShowReviews(product.id)}>
                  Reviews
                </button>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
