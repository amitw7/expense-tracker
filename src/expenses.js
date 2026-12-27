export const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other']

// Change the locale and currency here.
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })
export const formatMoney = (amount) => money.format(amount)

// Today in local time, in the same YYYY-MM-DD form as a date input.
export const today = () => new Date().toLocaleDateString('en-CA')

export const formatDate = (day) =>
  new Date(`${day}T00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })

export const formatMonth = (month) =>
  new Date(`${month}-01T00:00`).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })

// Add in whole paise so decimals do not drift.
export const total = (list) => list.reduce((sum, e) => sum + Math.round(e.amount * 100), 0) / 100
