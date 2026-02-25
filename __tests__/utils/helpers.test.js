// __tests__/utils/helpers.test.js
const { formatDate, calculateDueDate } = require('../../utils/helpers')

describe('Helper Functions', () => {
  describe('formatDate', () => {
    test('formats timestamp to YYYY-MM-DD', () => {
      // 2024-01-01 00:00:00 UTC
      const result = formatDate(1704067200000)
      expect(result).toBe('2024-01-01')
    })

    test('handles different timestamps correctly', () => {
      // 2024-12-25
      const result = formatDate(1735084800000)
      expect(result).toBe('2024-12-25')
    })

    test('pads single digit months and days', () => {
      // 2024-03-05
      const result = formatDate(1709596800000)
      expect(result).toBe('2024-03-05')
    })
  })

  describe('calculateDueDate', () => {
    test('adds 14 days to borrow date by default', () => {
      const borrowDate = new Date('2024-01-01')
      const dueDate = calculateDueDate(borrowDate.getTime())
      expect(dueDate).toBe('2024-01-15')
    })

    test('adds custom days when specified', () => {
      const borrowDate = new Date('2024-01-01')
      const dueDate = calculateDueDate(borrowDate.getTime(), 7)
      expect(dueDate).toBe('2024-01-08')
    })

    test('handles month boundary correctly', () => {
      const borrowDate = new Date('2024-01-25')
      const dueDate = calculateDueDate(borrowDate.getTime(), 14)
      expect(dueDate).toBe('2024-02-08')
    })
  })
})
