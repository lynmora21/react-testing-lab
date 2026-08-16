import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../../components/App";

describe("Add Transactions", () => {
  test("adds a new transaction to the frontend", async () => {
    const transactions = [];

    setFetchResponse(transactions);

    render(<App />);

    const user = userEvent.setup();

    const dateInput = document.querySelector('input[type="date"]');
    const descriptionInput = screen.getByPlaceholderText("Description");
    const categoryInput = screen.getByPlaceholderText("Category");
    const amountInput = screen.getByPlaceholderText("Amount");

    await user.type(dateInput, "2026-08-16");
    await user.type(descriptionInput, "Coffee");
    await user.type(categoryInput, "Food");
    await user.type(amountInput, "5.50");

    const addButton = screen.getByRole("button", {
      name: "Add Transaction",
    });

    await user.click(addButton);

    expect(await screen.findByText("Coffee")).toBeInTheDocument();
  });

  test("calls POST when a new transaction is submitted", async () => {
    const transactions = [];

    setFetchResponse(transactions);

    render(<App />);

    const user = userEvent.setup();

    const dateInput = document.querySelector('input[type="date"]');
    const descriptionInput = screen.getByPlaceholderText("Description");
    const categoryInput = screen.getByPlaceholderText("Category");
    const amountInput = screen.getByPlaceholderText("Amount");

    await user.type(dateInput, "2026-08-16");
    await user.type(descriptionInput, "Coffee");
    await user.type(categoryInput, "Food");
    await user.type(amountInput, "5.50");

    await user.click(
      screen.getByRole("button", {
        name: "Add Transaction",
      })
    );

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:6001/transactions",
      expect.objectContaining({
        method: "POST",
      })
    );
  });
});