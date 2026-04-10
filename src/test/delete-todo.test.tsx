import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, test, expect, beforeEach } from "vitest"
import App from "../App"

const STORAGE_KEY = "todo-app-todos"

const seedTodos = [
  { id: "1", text: "Buy groceries", completed: false, createdAt: "2024-01-01" },
  { id: "2", text: "Walk the dog", completed: false, createdAt: "2024-01-01" },
  { id: "3", text: "Read a book", completed: false, createdAt: "2024-01-01" },
]

describe("Delete Todo", () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTodos))
  })

  test("removes only the deleted todo and keeps the rest", async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText("Buy groceries")).toBeInTheDocument()
    expect(screen.getByText("Walk the dog")).toBeInTheDocument()
    expect(screen.getByText("Read a book")).toBeInTheDocument()

    // Delete "Walk the dog" (second item)
    const deleteButtons = screen.getAllByRole("button", { name: "Delete" })
    await user.click(deleteButtons[1])

    expect(screen.queryByText("Walk the dog")).not.toBeInTheDocument()
    expect(screen.getByText("Buy groceries")).toBeInTheDocument()
    expect(screen.getByText("Read a book")).toBeInTheDocument()
  })
})
