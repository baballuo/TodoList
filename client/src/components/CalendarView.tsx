import { useEffect, useRef } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import zhCnLocale from '@fullcalendar/core/locales/zh-cn'
import { useCalendarStore } from '../store'

export default function CalendarView() {
  const { events, fetchEvents, updateEvent, openModal } = useCalendarStore()
  const calendarRef = useRef<FullCalendar>(null)

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  const calendarEvents = events.map((event) => ({
    id: String(event.id),
    title: event.title,
    start: event.start,
    end: event.end ?? undefined,
    allDay: event.allDay,
    backgroundColor: event.color || '#3b82f6',
    borderColor: event.color || '#3b82f6',
    extendedProps: event,
  }))

  function handleDateClick(info: { date: Date; allDay: boolean }) {
    openModal(null, info.date.toISOString())
  }

  function handleEventClick(info: { event: any }) {
    const event = info.event.extendedProps as any
    openModal(event)
  }

  async function handleEventDrop(info: any) {
    try {
      await updateEvent(Number(info.event.id), {
        start: info.event.startStr,
        end: info.event.endStr ?? undefined,
        allDay: info.event.allDay,
      })
    } catch {
      info.revert()
    }
  }

  async function handleEventResize(info: any) {
    try {
      await updateEvent(Number(info.event.id), {
        end: info.event.endStr,
      })
    } catch {
      info.revert()
    }
  }

  function handleDatesSet(info: { startStr: string; endStr: string }) {
    fetchEvents(info.startStr, info.endStr)
  }

  return (
    <div className="flex-1 min-w-0 p-4 flex flex-col overflow-hidden">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        locale={zhCnLocale}
        events={calendarEvents}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        eventDrop={handleEventDrop}
        eventResize={handleEventResize}
        datesSet={handleDatesSet}
        nowIndicator={true}
        allDaySlot={true}
        slotMinTime="06:00:00"
        slotMaxTime="23:00:00"
        height="100%"
        editable={true}
        selectable={true}
        dayMaxEvents={true}
        firstDay={1}
        eventDurationEditable={true}
        droppable={true}
      />
    </div>
  )
}
