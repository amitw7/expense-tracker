import { useState } from 'react'
import ExpenseFields from './ExpenseFields.jsx'
import ExpenseItem from './ExpenseItem.jsx'
import { categories, formatMoney, today, total } from '../expenses.js'

const blank = () => ({ title: '', amount: '', category: categories[0], date: today() })

export default function Expenses({ expenses, setExpenses, month, setMonth }) {
  const [category, setCategory] = useState('all')
  const [draft, setDraft] = useState(blank)

  const visible = expenses
    .filter((e) => e.date.startsWith(month) && (category === 'all' || e.category === category))
    .sort((a, b) => b.date.localeCompare(a.date))

  const add = (event) => {
    event.preventDefault()
    const title = draft.title.trim()
    if (!title) return
    setExpenses([{ ...draft, title, amount: Number(draft.amount), id: crypto.randomUUID() }, ...expenses])
    setDraft(blank())
    // Make sure the new expense is not hidden by the current filters.
    setMonth(draft.date.slice(0, 7))
    if (category !== 'all' && category !== draft.category) setCategory('all')
  }

  const update = (id, changes) =>
    setExpenses(expenses.map((e) => (e.id === id ? { ...e, ...changes } : e)))

  const remove = (id) => setExpenses(expenses.filter((e) => e.id !== id))

  return (
    <section className="todos">
      <h1>Expenses</h1>
      <p className="subtitle">
        {visible.length
          ? `${formatMoney(total(visible))} across ${visible.length} expense${visible.length > 1 ? 's' : ''}`
          : 'Track what you spend.'}
      </p>

      <form onSubmit={add} className="card composer">
        <ExpenseFields value={draft} onChange={setDraft} />
        <button type="submit">Add expense</button>
      </form>

      <div className="toolbar">
        <input
          type="month"
          aria-label="Month"
          value={month}
          onChange={(e) => e.target.value && setMonth(e.target.value)}
        />
        <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="card empty">No expenses to show for this month.</p>
      ) : (
        <ul className="card list">
          {visible.map((e) => (
            <ExpenseItem key={e.id} expense={e} onUpdate={update} onDelete={remove} />
          ))}
        </ul>
      )}
    </section>
  )
}
