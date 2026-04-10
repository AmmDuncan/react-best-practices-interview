import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, test, expect, beforeEach } from "vitest"
import App from "../App"

const STORAGE_KEY = "todo-app-todos"

describe("Filter indicator", () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
  })

  test("visually distinguishes the active filter button from inactive ones", async () => {
    const user = userEvent.setup()
    render(<App />)

    const allButton = screen.getByRole("button", { name: "All" })
    const activeButton = screen.getByRole("button", { name: "Active" })
    const completedButton = screen.getByRole("button", { name: "Completed" })

    // "All" is the default filter — it should look different from the others
    expect(allButton).toHaveAttribute("aria-pressed", "true")

    await user.click(activeButton)
    expect(activeButton).toHaveAttribute("aria-pressed", "true")
    expect(allButton).toHaveAttribute("aria-pressed", "false")
    expect(completedButton).toHaveAttribute("aria-pressed", "false")

    await user.click(completedButton)
    expect(completedButton).toHaveAttribute("aria-pressed", "true")
    expect(allButton).toHaveAttribute("aria-pressed", "false")
    expect(activeButton).toHaveAttribute("aria-pressed", "false")
  })
})
