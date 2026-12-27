import { useEffect, useState } from 'react'
import Expenses from './components/Expenses.jsx'
import Summary from './components/Summary.jsx'
import Icon from './components/Icon.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import { today } from './expenses.js'

const sections = {
  expenses: { label: 'Expenses', icon: 'wallet' },
  summary: { label: 'Summary', icon: 'chart' },
}

// The URL hash holds the current section, so reload and back/forward work.
const readHash = () => {
  const id = window.location.hash.slice(1)
  return Object.hasOwn(sections, id) ? id : 'expenses'
}

export default function App() {
  const [current, setCurrent] = useState(readHash)
  const [expenses, setExpenses] = useLocalStorage('expenses.items', [])
  const [month, setMonth] = useState(() => today().slice(0, 7))

  useEffect(() => {
    const onChange = () => setCurrent(readHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="logo">E</span>
          <span>Expense Tracker</span>
        </div>
        <nav aria-label="Sections">
          {Object.entries(sections).map(([id, { label, icon }]) => (
            <a key={id} className="side-item" href={`#${id}`} aria-current={id === current ? 'page' : undefined}>
              <Icon name={icon} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </aside>

      <main>
        {current === 'expenses' ? (
          <Expenses expenses={expenses} setExpenses={setExpenses} month={month} setMonth={setMonth} />
        ) : (
          <Summary expenses={expenses} month={month} setMonth={setMonth} />
        )}
      </main>
    </div>
  )
}
