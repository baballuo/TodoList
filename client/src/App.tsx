import { useEffect } from 'react'
import CalendarView from './components/CalendarView'
import EventModal from './components/EventModal'
import Sidebar from './components/Sidebar'
import { useCalendarStore } from './store'

function App() {
  const checkAutoStart = useCalendarStore((s) => s.checkAutoStart)

  useEffect(() => {
    checkAutoStart()
    const timer = setInterval(checkAutoStart, 60_000)
    return () => clearInterval(timer)
  }, [checkAutoStart])

  return (
    <div className="h-screen flex bg-gray-50 overflow-hidden">
      <Sidebar />
      <CalendarView />
      <EventModal />
    </div>
  )
}

export default App
