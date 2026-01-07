export function TodoItem({ completed, id, title, toggleTodo, deleteTodo }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={() => toggleTodo(id)}
        />
        {title}
      </label>
      <button type="button" onClick={() => deleteTodo(id)} className="btn-danger">
        Delete
      </button>
    </li>
  )
}