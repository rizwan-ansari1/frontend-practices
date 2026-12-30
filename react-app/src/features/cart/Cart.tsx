import { useAppSelector, useAppDispatch } from "../../app/hooks";
import {
  selectCartItems,
  selectCartTotal,
  decrease,
  clearCart,
} from "./cartSlice";

export default function Cart() {
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const dispatch = useAppDispatch();
  return (
    <section className="box">
      <h2>Cart</h2>
      {items.length === 0 && <p>Your cart is empty</p>}
      <ul>
        {items.map((item) => (
          <li key={item.lineId} className="row">
            <span>
              {item.title} * {item.quantity}
            </span>
            <button onClick={() => dispatch(decrease(item.lineId))}>-</button>
          </li>
        ))}
      </ul>
      {items.length > 0 && <p>Total: ${total.toFixed(2)}</p>}
      {items.length > 0 && (
        <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
      )}
    </section>
  );
}
