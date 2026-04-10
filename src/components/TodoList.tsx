import type { Todo } from "../types"
import TodoItem from "./TodoItem"

interface TodoListProps {
  todos: Todo[]
  onDelete: (id: string) => void
  onToggle: (id: string) => void
  onUpdate: (id: string, text: string) => void
}

export default function TodoList({
  todos,
  onDelete,
  onToggle,
  onUpdate,
}: TodoListProps) {
  if (todos.length === 0) {
    return <p style={{ color: "#999" }}>No todos yet. Add one above!</p>
  }

  return (
    <ul style={{ padding: 0, margin: 0 }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}
