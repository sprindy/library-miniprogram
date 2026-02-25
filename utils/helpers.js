const formatDate = (timestamp) => {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const calculateDueDate = (borrowDate, days = 14) => {
  const date = new Date(borrowDate)
  date.setDate(date.getDate() + days)
  return formatDate(date.getTime())
}

module.exports = { formatDate, calculateDueDate }
