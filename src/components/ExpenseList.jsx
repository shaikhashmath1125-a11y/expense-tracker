export default function ExpenseList({ expenses, onDelete }) {
  // Empty state: tell the user what to do next.
  if (expenses.length === 0) {
    return <p className="empty">No expenses here yet. Add one above to get started.</p>;
  }

  return (
    <ul className="list">
      {/* .map turns each expense into a list item. `key` helps React track items. */}
      {expenses.map((e) => (
        <li key={e.id} className={`item cat-${e.category.toLowerCase()}`}>
          <div>
            <strong>{e.title}</strong>
            <span className="meta">{e.category}, {new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
          </div>
          <span className="amount">₹{e.amount.toLocaleString("en-IN")}</span>
          <button className="del" onClick={() => onDelete(e.id)} aria-label={`Delete ${e.title}`}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
