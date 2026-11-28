import type { Todo } from "./api";

interface Props {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
  return (
    <li className={todo.completed ? "item done" : "item"}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
      />
      <span className="title">{todo.title}</span>
      <button onClick={() => onEdit(todo)}>Edit</button>
      <button className="danger" onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </li>
  );
}
