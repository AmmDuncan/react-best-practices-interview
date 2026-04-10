import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { nanoid } from "nanoid"
import "./index.css"
import App from "./App"
import type { Todo } from "./types"

const STORAGE_KEY = "todo-app-todos"

if (!localStorage.getItem(STORAGE_KEY)) {
  const seedData: Todo[] = [
    { id: nanoid(), text: "Buy groceries", completed: false, createdAt: new Date() },
    { id: nanoid(), text: "Walk the dog", completed: true, createdAt: new Date() },
    { id: nanoid(), text: "Read a book", completed: false, createdAt: new Date() },
    { id: nanoid(), text: "Fix the bug", completed: false, createdAt: new Date() },
    { id: nanoid(), text: "Call mom", completed: false, createdAt: new Date() },
  ]

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData))
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

