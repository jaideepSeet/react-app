import { useState } from "react"

function Todoinput({ addTodo }) {
  const [todo, setTodo] = useState("")

  const handleAdd = () => {
    if (todo.trim() !== "") {
      addTodo(todo.trim())
      setTodo("")
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd()
  }

  return (
    <div className="input-card">
      <input
        id="todo-input"
        type="text"
        placeholder="What needs to be done?"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        onKeyDown={handleKeyDown}
        autoComplete="off"
      />
      <button id="add-todo-btn" className="add-btn" onClick={handleAdd}>
        <span>＋</span> Add
      </button>
    </div>
  )
}

export default Todoinput
