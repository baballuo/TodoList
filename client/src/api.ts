import axios from 'axios'
import type { CalendarEvent, CreateEventInput, UpdateEventInput } from './types'

const api = axios.create({ baseURL: '/api' })

export async function fetchEvents(start?: string, end?: string): Promise<CalendarEvent[]> {
  const params: Record<string, string> = {}
  if (start) params.start = start
  if (end) params.end = end
  const { data } = await api.get<CalendarEvent[]>('/events', { params })
  return data
}

export async function fetchEvent(id: number): Promise<CalendarEvent> {
  const { data } = await api.get<CalendarEvent>(`/events/${id}`)
  return data
}

export async function createEvent(input: CreateEventInput): Promise<CalendarEvent> {
  const { data } = await api.post<CalendarEvent>('/events', input)
  return data
}

export async function updateEvent(id: number, input: UpdateEventInput): Promise<CalendarEvent> {
  const { data } = await api.patch<CalendarEvent>(`/events/${id}`, input)
  return data
}

export async function deleteEvent(id: number): Promise<void> {
  await api.delete(`/events/${id}`)
}
