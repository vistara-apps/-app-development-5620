import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount)
}

export function formatNumber(number) {
  return new Intl.NumberFormat('en-US').format(number)
}

export function calculateCostPerToken(model) {
  return model.costStructure?.perToken || 0
}

export function getModelIcon(category) {
  switch (category) {
    case 'text':
      return '📝'
    case 'image':
      return '🖼️'
    case 'audio':
      return '🔊'
    case 'video':
      return '🎥'
    case 'code':
      return '💻'
    default:
      return '🤖'
  }
}