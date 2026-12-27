import { categories, formatMoney, formatMonth, total } from '../expenses.js'

export default function Summary({ expenses, month, setMonth }) {
  const inMonth = expenses.filter((e) => e.date.startsWith(month))
  const spent = total(inMonth)
  const rows = categories
    .map((name) => ({ name, amount: total(inMonth.filter((e) => e.category === name)) }))
    .filter((row) => row.amount > 0)
    .sort((a, b) => b.amount - a.amount)

  return (
    <section className="todos">
      <h1>Summary</h1>
      <p className="subtitle">{formatMonth(month)}</p>
      <div className="toolbar">
        <input
          type="month"
          aria-label="Month"
          value={month}
          onChange={(e) => e.target.value && setMonth(e.target.value)}
        />
        <strong className="total">{formatMoney(spent)}</strong>
      </div>

      {rows.length === 0 ? (
        <p className="card empty">Nothing spent this month.</p>
      ) : (
        <ul className="card list">
          {rows.map(({ name, amount }) => (
            <li key={name}>
              <div className="row">
                <span>{name}</span>
                <span>{formatMoney(amount)} · {Math.round((amount / spent) * 100)}%</span>
              </div>
              <div className="progress">
                <div style={{ width: `${(amount / spent) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
