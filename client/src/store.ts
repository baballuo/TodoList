import { create } from 'zustand'
import type { CalendarEvent } from './types'
import * as api from './api'

interface CalendarStore {
  events: CalendarEvent[]
  loading: boolean
  modalOpen: boolean
  selectedEvent: CalendarEvent | null
  selectedDate: string | null

  fetchEvents: (start?: string, end?: string) => Promise<void>
  createEvent: (data: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateEvent: (id: number, data: Partial<CalendarEvent>) => Promise<void>
  deleteEvent: (id: number) => Promise<void>

  openModal: (event?: CalendarEvent | null, date?: string | null) => void
  closeModal: () => void
  checkAutoStart: () => void
}

export const useCalendarStore = create<CalendarStore>((set, get) => ({
  events: [],
  loading: false,
  modalOpen: false,
  selectedEvent: null,
  selectedDate: null,

  fetchEvents: async (start, end) => {
    set({ loading: true })
    try {
      const events = await api.fetchEvents(start, end)
      set({ events })
      get().checkAutoStart()
    } finally {
      set({ loading: false })
    }
  },

  createEvent: async (data) => {
    const event = await api.createEvent(data)
    set((state) => ({ events: [...state.events, event] }))
  },

  updateEvent: async (id, data) => {
    const updated = await api.updateEvent(id, data)
    set((state) => ({
      events: state.events.map((e) => (e.id === id ? updated : e)),
    }))
  },

  deleteEvent: async (id) => {
    await api.deleteEvent(id)
    set((state) => ({ events: state.events.filter((e) => e.id !== id) }))
  },

  openModal: (event, date) => {
    set({ modalOpen: true, selectedEvent: event ?? null, selectedDate: date ?? null })
  },

  closeModal: () => {
    set({ modalOpen: false, selectedEvent: null, selectedDate: null })
  },

  checkAutoStart: () => {
    const { events, updateEvent } = get()
    const now = Date.now()
    for (const event of events) {
      if (event.status !== 'TODO') continue
      if (event.allDay) continue
      const startMs = new Date(event.start).getTime()
      const endMs = event.end ? new Date(event.end).getTime() : startMs
      if (now >= startMs && now <= endMs) {
        updateEvent(event.id, { status: 'IN_PROGRESS' })
      }
    }
  },
}))
