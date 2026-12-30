import { FormEvent, useState } from "react";
import { useAddReviewsMutation, useGetReviewsQuery } from "./reviewsApi";

interface Props {
  productId: number;
  title: string;
  onClose: () => void;
}

export default function Reviews({ productId, title, onClose }: Props) {
  const { data, isLoading, isFetching, isError, refetch } =
    useGetReviewsQuery(productId);

  const [addReview, { isLoading: isSending }] = useAddReviewsMutation();
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      await addReview({ productId, body: text.trim() }).unwrap();
      setText("");
      setMessage("Sent!(The practice server does not keep it.)");
    } catch {
      setMessage("could not send your review ");
    }
  }

  return (
    <section className="box">
      <div className="row">
        <h2>Reviews: {title}</h2>
        <button onClick={onClose}>Close</button>
      </div>
      {isLoading && <p>Loading reviews...</p>}
      {isFetching && !isLoading && <p>Refetching...</p>}
      {isError && (
        <p className="error">
          Could not load reviews <button onClick={refetch}>Retry</button>
        </p>
      )}
      {data?.comments.length === 0 && <p>No revies yet</p>}

      <ul>
        {data?.comments.map((r) => (
          <li key={r.id}>
            <strong>{r.user.username}:</strong>
            {r.body}
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a review"
        />
        <button disabled={isSending}>
          {isSending ? "Sending..." : "Send"}
        </button>
      </form>
      {message && <p>{message}</p>}
    </section>
  );
}
