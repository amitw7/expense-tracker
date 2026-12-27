import { useState } from 'react'
import Icon from './Icon.jsx'
import ExpenseFields from './ExpenseFields.jsx'
import { formatDate, formatMoney } from '../expenses.js'

export default function ExpenseItem({ expense, onUpdate, onDelete }) {
  const [draft, setDraft] = useState(null) // non-null while editing

  if (draft) {
    const save = (event) => {
      event.preventDefault()
      const title = draft.title.trim()
      if (!title) return
      onUpdate(expense.id, { ...draft, title, amount: Number(draft.amount) })
      setDraft(null)
    }

    return (
      <li>
        <form className="edit" onSubmit={save} onKeyDown={(e) => e.key === 'Escape' && setDraft(null)}>
          <ExpenseFields value={draft} onChange={setDraft} autoFocus />
          <div className="actions">
            <button type="button" className="quiet" onClick={() => setDraft(null)}>Cancel</button>
            <button type="submit">Save</button>
          </div>
        </form>
      </li>
    )
  }

  const { title, amount, category, date } = expense

  return (
    <li className="expense">
      <span className="title">{title}</span>
      <div className="meta">
        <span className="badge">{category}</span>
        <span className="badge">{formatDate(date)}</span>
      </div>
      <strong className="amount">{formatMoney(amount)}</strong>
      <div className="actions">
        <button
          className="icon-button"
          aria-label={`Edit ${title}`}
          onClick={() => setDraft({ title, amount: String(amount), category, date })}
        >
          <Icon name="edit" />
        </button>
        <button
          className="icon-button danger"
          aria-label={`Delete ${title}`}
          onClick={() => window.confirm(`Delete "${title}"?`) && onDelete(expense.id)}
        >
          <Icon name="trash" />
        </button>
      </div>
    </li>
  )
}
