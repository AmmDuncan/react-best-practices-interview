import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, test, expect, beforeEach } from "vitest"
import App from "../App"

const STORAGE_KEY = "todo-app-todos"

describe("Add Todo validation", () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
  })

  test("does not add a todo when the input is empty", async () => {
    const user = userEvent.setup()
    render(<App />)

    const addButton = screen.getByRole("button", { name: "Add" })
    await user.click(addButton)

    // Should still show the empty state — no todo was added
    expect(screen.getByText("No todos yet. Add one above!")).toBeInTheDocument()
  })

  test("does not add a todo when the input is only whitespace", async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText("What needs to be done?")
    await user.type(input, "   ")

    const addButton = screen.getByRole("button", { name: "Add" })
    await user.click(addButton)

    expect(screen.getByText("No todos yet. Add one above!")).toBeInTheDocument()
  })
})
