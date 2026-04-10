import { useTodos } from "./hooks/useTodos"
import TodoList from "./components/TodoList"
import AddTodo from "./components/AddTodo"

function App() {
  const {
    filteredTodos,
    searchQuery,
    completedCount,
    totalCount,
    setFilter,
    setSearchQuery,
    addTodo,
    deleteTodo,
    toggleTodo,
    updateTodo,
  } = useTodos()

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "0 16px",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Search todos..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "16px",
          boxSizing: "border-box",
        }}
      />

      <AddTodo onAdd={addTodo} />

      <div style={{ marginBottom: "16px", display: "flex", gap: "8px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <TodoList
        todos={filteredTodos}
        onDelete={deleteTodo}
        onToggle={toggleTodo}
        onUpdate={updateTodo}
      />

      <div
        style={{
          marginTop: "16px",
          color: "#666",
          fontSize: "14px",
          display: "flex",
          gap: "16px",
        }}
      >
        <span>Total: {totalCount}</span>
        <span>Completed: {completedCount}</span>
      </div>
    </div>
  )
}

export default App
