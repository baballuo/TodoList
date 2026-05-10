export interface CalendarEvent {
  id: number
  title: string
  description?: string | null
  start: string
  end?: string | null
  allDay: boolean
  color?: string | null
  status: string
  priority: string
  location?: string | null
  repeatRule?: string | null
  createdAt: string
  updatedAt: string
}

export type CreateEventInput = Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>
export type UpdateEventInput = Partial<CreateEventInput>
