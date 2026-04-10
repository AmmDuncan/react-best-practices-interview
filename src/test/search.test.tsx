import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, test, expect, beforeEach } from "vitest"
import App from "../App"

const STORAGE_KEY = "todo-app-todos"

// Seed data mirrors main.tsx — mixed property names that cause search to crash
const seedTodos = [
  { id: 1, title: "Buy groceries", completed: false },
  { _id: 2, name: "Walk the dog", done: true },
  { id: 3, text: "Read a book", completed: false, done: false },
]

describe("Search", () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTodos))
  })

  test("does not crash when searching todos with inconsistent property names", async () => {
    const user = userEvent.setup()
    render(<App />)

    const searchInput = screen.getByPlaceholderText("Search todos...")

    // Typing in search should not crash the app even if some todos
    // use 'title' or 'name' instead of 'text'
    await user.type(searchInput, "Buy")

    // App should still be rendered (not crashed)
    expect(screen.getByPlaceholderText("Search todos...")).toBeInTheDocument()
  })

  test("returns matching results when searching by todo text", async () => {
    const user = userEvent.setup()

    // Use well-formed data for this test
    localStorage.clear()
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { id: "1", text: "Buy groceries", completed: false, createdAt: "2024-01-01" },
        { id: "2", text: "Walk the dog", completed: false, createdAt: "2024-01-01" },
        { id: "3", text: "Read a book", completed: false, createdAt: "2024-01-01" },
      ]),
    )
    render(<App />)

    const searchInput = screen.getByPlaceholderText("Search todos...")
    await user.type(searchInput, "Walk")

    expect(screen.getByText("Walk the dog")).toBeInTheDocument()
    expect(screen.queryByText("Buy groceries")).not.toBeInTheDocument()
    expect(screen.queryByText("Read a book")).not.toBeInTheDocument()
  })
})
