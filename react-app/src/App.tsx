import "./App.css";
import Cart from "./features/cart/Cart";
import Products from "./features/producsts/Products";
import { useState } from "react";
import { useAppSelector } from "./app/hooks";
import Reviews from "./features/reviews/Reviews";
import RegisterForm from "../src/RegisterForm";

export default function App() {
  const [openId, setOpenId] = useState<number | null>(null);
  const openProduct = useAppSelector((state) =>
    state.products.items.find((p) => p.id === openId),
  );
  return (
    <main className="app">
      <h1>Mini Store</h1>
      <div className="columns">
        <Products onShowReviews={setOpenId} />
        <Cart />
      </div>
      {openProduct && (
        <Reviews
          key={openProduct.id}
          productId={openProduct.id}
          title={openProduct.title}
          onClose={() => setOpenId(null)}
        />
      )}
      <RegisterForm />
    </main>
  );
}
