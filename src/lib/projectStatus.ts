import type { Project } from '@/types/schemas'

export function projectStatusLabel(status: Project['status']): string {
  switch (status) {
    case 'completed':
      return 'Completed'
    case 'in-progress':
      return 'In progress'
    case 'planned':
      return 'Planned'
    case 'professional-work':
      return 'Professional work'
    default:
      return status
  }
}

export function projectStatusTone(
  status: Project['status'],
): 'success' | 'accent' | 'warning' | 'neutral' {
  switch (status) {
    case 'completed':
      return 'success'
    case 'in-progress':
      return 'accent'
    case 'planned':
      return 'warning'
    case 'professional-work':
      return 'neutral'
    default:
      return 'neutral'
  }
}
