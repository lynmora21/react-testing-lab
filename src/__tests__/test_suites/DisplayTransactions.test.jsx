import { render, screen } from "@testing-library/react";
import App from "../../components/App";

describe("Display Transactions", () => {
  test("displays transactions on startup", async () => {
    const transactions = [
      {
        id: "1",
        date: "2019-12-01",
        description: "Paycheck from Bob's Burgers",
        category: "Income",
        amount: 1000,
      },
    ];

    setFetchResponse(transactions);

    render(<App />);

    expect(
      await screen.findByText("Paycheck from Bob's Burgers")
    ).toBeInTheDocument();
  });
});