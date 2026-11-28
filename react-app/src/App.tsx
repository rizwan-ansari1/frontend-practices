import { useEffect, useState, type FormEvent } from "react";
import { api, type Todo, type NewTodo } from "./api";
import TodoItem from "./TodoItem";
import "./App.css";
import { getErrorMessage } from "./api";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [slow, setSlow] = useState(false);
  const [lastCall, setLastCall] = useState<{
    label: string;
    status: number;
    contentType: string;
  } | null>(null);

  async function loadTodos() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<Todo[]>("/todos", { params: { _limit: 8 } });
      setTodos(res.data);
      setLastCall({
        label: "GET /todos?_limit=8",
        status: res.status,
        contentType: String(res.headers["content-type"] ?? "unknown"),
        // contentType: String(res.headers.get("content-type") ?? "unknown"),
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  async function addTodo(e: FormEvent) {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    try {
      const body: NewTodo = { title, completed: false, userId: 1 };
      const res = await api.post<Todo>("/todos", body);
      const created = { ...res.data, id: Date.now() };
      setTodos((prev) => [{ ...res.data, id: Date.now() }, ...prev]);
      setNewTitle("");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function toggleTodo(todo: Todo) {
    try {
      const res = await api.patch<Todo>(`/todos/${todo.id}`, {
        completed: !todo.completed,
      });
      setTodos((prev) =>
        prev.map((t) => (t.id === todo.id ? { ...t, ...res.data } : t)),
      );
    } catch (err) {
      {
        setError(getErrorMessage(err));
      }
    }
  }

  async function editTodo(todo: Todo) {
    const title = window.prompt("New title:", todo.title)?.trim();
    if (!title) return;
    try {
      const res = await api.put<Todo>(`/todos/${todo.id}`, { ...todo, title });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data : t)));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function deleteTodo(id: number) {
    try {
      await api.delete(`/todos/${id}`);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function breakIt(kind: "404" | "timeout" | "network") {
    setError(null);
    try {
      if (kind === "404") await api.get("/todos/99999");
      if (kind === "timeout") await api.get("/todos", { timeout: 1 });
      if (kind === "network") {
        await api.get("/todos", { baseURL: "https://no-such-host.invalid" });
      }
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  function toggleSlowMode(on: boolean) {
    api.defaults.timeout = on ? 1 : 5000;
    setSlow(on);
  }

  return (
    <main className="app">
      <h1>Todo Desk</h1>
      <form className="add-form" onSubmit={addTodo}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="add a todo..."
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="banner">⚠ {error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="list">
          {todos.map((t) => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={toggleTodo}
              onEdit={editTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}
      {lastCall && (
        <p className="last-call">
          Last call : <strong>{lastCall.label}</strong> {lastCall.status}
          <br />
          content-type : {lastCall.contentType}
        </p>
      )}
      <label>
        <input
          type="checkbox"
          checked={slow}
          onChange={(e) => toggleSlowMode(e.target.checked)}
        />
        {""}
        Slow-network mode(timeout 1 ms)
      </label>
      <section className="lab">
        <h2>Error Lab</h2>
        <div className="lab-buttons">
          <button onClick={() => breakIt("404")}> Force 404</button>
          <button onClick={() => breakIt("timeout")}>Force timeout</button>
          <button onClick={() => breakIt("network")}>Bad host</button>
          <button onClick={loadTodos}>Reload list</button>
        </div>
      </section>
    </main>
  );
}
