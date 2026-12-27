import { categories } from '../expenses.js'

export default function ExpenseFields({ value, onChange, autoFocus }) {
  const set = (key) => (e) => onChange({ ...value, [key]: e.target.value })

  return (
    <div className="fields">
      <input
        className="title-input"
        aria-label="Description"
        placeholder="What did you spend on?"
        required
        autoFocus={autoFocus}
        value={value.title}
        onChange={set('title')}
      />
      <input
        type="number"
        aria-label="Amount"
        placeholder="Amount"
        required
        min="0.01"
        step="0.01"
        inputMode="decimal"
        value={value.amount}
        onChange={set('amount')}
      />
      <select aria-label="Category" value={value.category} onChange={set('category')}>
        {categories.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input type="date" aria-label="Date" required value={value.date} onChange={set('date')} />
    </div>
  )
}
