import { useState } from "react"
import Header from "./components/Header"
import Todoinput from "./components/Todoinput"
import Todolist from "./components/Todolist"
import "./App.css"

function App() {
  const [todos, setTodos] = useState([])

  const handleAddTodo = (todo) => {
    setTodos([...todos, todo])
  }

  const handleDeleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index)
    setTodos(newTodos)
  }

  return (
    <div className="app">
      <Header />
      <Todoinput addTodo={handleAddTodo} />
      <Todolist todos={todos} deleteTodo={handleDeleteTodo} />
    </div>
  )
}

export default App