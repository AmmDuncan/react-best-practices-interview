import type { Todo } from "./types"

const STORAGE_KEY = "todo-app-todos"

export function loadFromStorage(): Todo[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  return JSON.parse(raw) as Todo[]
}

export function saveToStorage(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}
