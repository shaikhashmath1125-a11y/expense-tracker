import { useState } from "react";
import { CATEGORIES } from "../App";

// PROPS: the parent (App) passes in `onAdd`, a function this form calls on submit.
export default function ExpenseForm({ onAdd }) {
  // Each input is "controlled": React state is the single source of truth.
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    if (!title.trim() || Number(amount) <= 0) {
      setError("Enter a title and an amount greater than 0.");
      return;
    }
    onAdd({ title: title.trim(), amount: Number(amount), category, date });
    setTitle("");
    setAmount("");
    setError("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Lunch at canteen" />
      </label>
      <label>
        Amount (₹)
        <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="120" />
      </label>
      <label>
        Category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>
        Date
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <button type="submit" className="add">Add expense</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
