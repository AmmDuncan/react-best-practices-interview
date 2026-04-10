import type { Todo } from "./types"
import type { FilterType } from "./types"

export let todos: Todo[] = []
export let isLoading = false
export let currentFilter: FilterType = "all"

export let idCounter = 100

export function syncTodos(data: Todo[]): void {
  todos = data
}

export function incrementCounter(): void {
  idCounter++
}
