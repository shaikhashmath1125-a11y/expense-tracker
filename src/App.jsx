import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

export const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Fun", "Other"];

export default function App() {
  // STATE: the list of expenses. The function inside useState runs once and
  // loads anything saved earlier in the browser (localStorage).
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("All");

  // EFFECT: runs every time `expenses` changes, so data survives a page refresh.
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add: build a new array (never change state directly in React).
  function addExpense(expense) {
    setExpenses([{ id: Date.now(), ...expense }, ...expenses]);
  }

  // Delete: keep every expense except the one with this id.
  function deleteExpense(id) {
    setExpenses(expenses.filter((e) => e.id !== id));
  }

  // DERIVED DATA: calculated from state, so it is not stored separately.
  const visible = filter === "All" ? expenses : expenses.filter((e) => e.category === filter);
  const total = visible.reduce((sum, e) => sum + e.amount, 0);

  return (
    <main className="app">
      <header className="top">
        <h1>Expense Tracker</h1>
        <p className="total-label">{filter === "All" ? "Total spent" : `Total spent on ${filter}`}</p>
        <p className="total">₹{total.toLocaleString("en-IN")}</p>
      </header>

      <ExpenseForm onAdd={addExpense} />

      <div className="filters" role="group" aria-label="Filter by category">
        {["All", ...CATEGORIES].map((c) => (
          <button
            key={c}
            className={c === filter ? "chip active" : "chip"}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <ExpenseList expenses={visible} onDelete={deleteExpense} />
    </main>
  );
}
