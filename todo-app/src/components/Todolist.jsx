import Todoitem from "./Todoitem"

function Todolist({ todos, deleteTodo }) {
  return (
    <div>
      <div className="todo-meta">
        <span className="todo-count">
          <span>{todos.length}</span> {todos.length === 1 ? "task" : "tasks"} remaining
        </span>
      </div>

      {todos.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📝</span>
          <p>No todos yet.<br />Add one above to get started!</p>
        </div>
      ) : (
        <div className="todo-list">
          {todos.map((todo, index) => (
            <Todoitem
              key={index}
              todo={todo}
              index={index}
              deleteTodo={deleteTodo}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Todolist