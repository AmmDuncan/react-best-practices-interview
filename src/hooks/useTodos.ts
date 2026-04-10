import { useState, useEffect, useMemo } from "react"
import { nanoid } from "nanoid"
import type { Todo, FilterType } from "../types"
import { loadFromStorage, saveToStorage } from "../storage"
import { syncTodos } from "../globals"

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const stored = loadFromStorage()
    setTodos(stored)
    syncTodos(stored)
  }, [])

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: nanoid(),
      text,
      completed: false,
      createdAt: new Date(),
    }
    const updated = [...todos, newTodo]
    setTodos(updated)
    syncTodos(updated)
    saveToStorage(updated)
  }

  const deleteTodo = (id: string) => {
    const updated = todos.filter((t) => t.id !== id)
    setTodos(updated)
    syncTodos(updated)
    saveToStorage(updated)
  }

  const toggleTodo = (id: string) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t,
    )
    setTodos(updated)
    syncTodos(updated)
    saveToStorage(updated)
  }

  const updateTodo = (id: string, text: string) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, text } : t,
    )
    setTodos(updated)
    syncTodos(updated)
    saveToStorage(updated)
  }

  const filteredTodos = useMemo(() => {
    let result = todos

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter((t) => t.text.toLowerCase().includes(query))
    }

    if (filter === "active") {
      return result.filter((t) => !t.completed)
    }
    if (filter === "completed") {
      return result.filter((t) => t.completed)
    }

    return result
  }, [todos, filter, searchQuery])

  const completedCount = todos.filter((t) => t.completed).length

  return {
    filteredTodos,
    filter,
    searchQuery,
    completedCount,
    totalCount: todos.length,
    setFilter,
    setSearchQuery,
    addTodo,
    deleteTodo,
    toggleTodo,
    updateTodo,
  }
}
