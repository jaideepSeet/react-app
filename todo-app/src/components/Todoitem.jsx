function Todoitem({ todo, index, deleteTodo }) {
  return (
    <div className="todo-item">
      <div className="todo-number">{index + 1}</div>
      <p className="todo-text">{todo}</p>
      <button
        id={`delete-todo-${index}`}
        className="delete-btn"
        onClick={() => deleteTodo(index)}
        aria-label="Delete todo"
        title="Delete"
      >
        🗑
      </button>
    </div>
  )
}

export default Todoitem
