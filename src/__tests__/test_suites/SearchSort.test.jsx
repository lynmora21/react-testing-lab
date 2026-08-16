import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../../components/App";

describe("Search and Sort Transactions", () => {
  test("filters transactions when the search input changes", async () => {
    const transactions = [
      {
        id: "1",
        date: "2019-12-01",
        description: "Paycheck from Bob's Burgers",
        category: "Income",
        amount: 1000,
      },
      {
        id: "2",
        date: "2019-12-01",
        description: "South by Southwest Quinoa Bowl at Fresh & Co",
        category: "Food",
        amount: -10.55,
      },
    ];

    setFetchResponse(transactions);

    render(<App />);

    expect(
      await screen.findByText("Paycheck from Bob's Burgers")
    ).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(
      "Search your Recent Transactions"
    );

    const user = userEvent.setup();

    await user.type(searchInput, "Paycheck");

    expect(
      screen.getByText("Paycheck from Bob's Burgers")
    ).toBeInTheDocument();

    expect(
      screen.queryByText(
        "South by Southwest Quinoa Bowl at Fresh & Co"
      )
    ).not.toBeInTheDocument();
  });

  test("sorts transactions by category", async () => {
    const transactions = [
      {
        id: "1",
        date: "2019-12-01",
        description: "Paycheck from Bob's Burgers",
        category: "Income",
        amount: 1000,
      },
      {
        id: "2",
        date: "2019-12-01",
        description: "South by Southwest Quinoa Bowl at Fresh & Co",
        category: "Food",
        amount: -10.55,
      },
      {
        id: "3",
        date: "2019-12-02",
        description: "Lyft Ride",
        category: "Transportation",
        amount: -13.25,
      },
    ];

    setFetchResponse(transactions);

    render(<App />);

    await screen.findByText("Paycheck from Bob's Burgers");

    const sortSelect = screen.getByRole("combobox");

    const user = userEvent.setup();

    await user.selectOptions(sortSelect, "category");

    const rows = screen.getAllByRole("row");

    expect(rows[1]).toHaveTextContent("Food");
    expect(rows[2]).toHaveTextContent("Income");
    expect(rows[3]).toHaveTextContent("Transportation");
  });
});