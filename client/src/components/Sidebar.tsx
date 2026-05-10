import { useCalendarStore } from '../store'
import { useState } from 'react'

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  TODO: { label: '待办', color: 'bg-gray-200 text-gray-700' },
  IN_PROGRESS: { label: '进行中', color: 'bg-blue-100 text-blue-700' },
  COMPLETED: { label: '已完成', color: 'bg-green-100 text-green-700' },
  CANCELLED: { label: '已取消', color: 'bg-red-100 text-red-700' },
}

const PRIORITY_MAP: Record<string, { label: string; color: string }> = {
  LOW: { label: '低', color: 'text-gray-400' },
  MEDIUM: { label: '中', color: 'text-yellow-500' },
  HIGH: { label: '高', color: 'text-red-500' },
}

export default function Sidebar() {
  const { events, openModal } = useCalendarStore()
  const [filter, setFilter] = useState<string>('all')

  const filtered = filter === 'all'
    ? events
    : events.filter((e) => e.status === filter)

  const sorted = [...filtered].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  )

  function formatDate(dateStr: string) {
    const d = new Date(dateStr)
    return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  return (
    <div className="w-80 border-r border-gray-200 bg-white flex flex-col h-full">
      {/* 新建按钮 */}
      <div className="p-4 border-b border-gray-200">
        <button
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer"
          onClick={() => openModal(null, new Date().toISOString())}
        >
          + 新建任务
        </button>
      </div>

      {/* 筛选 */}
      <div className="px-4 py-3 border-b border-gray-200 flex gap-1 flex-wrap">
        {[
          { value: 'all', label: '全部' },
          { value: 'TODO', label: '待办' },
          { value: 'IN_PROGRESS', label: '进行中' },
          { value: 'COMPLETED', label: '已完成' },
        ].map((f) => (
          <button
            key={f.value}
            className={`px-2.5 py-1 text-xs rounded-full cursor-pointer transition-colors ${
              filter === f.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 任务列表 */}
      <div className="flex-1 overflow-y-auto">
        {sorted.length === 0 ? (
          <div className="p-4 text-center text-gray-400 text-sm">
            暂无任务
          </div>
        ) : (
          sorted.map((event) => {
            const status = STATUS_MAP[event.status] || STATUS_MAP.TODO
            const priority = PRIORITY_MAP[event.priority] || PRIORITY_MAP.MEDIUM
            return (
              <div
                key={event.id}
                className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => openModal(event)}
              >
                <div className="flex items-start gap-2">
                  <div
                    className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                    style={{ backgroundColor: event.color || '#3b82f6' }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-medium truncate ${event.status === 'COMPLETED' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                      {event.title}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {formatDate(event.start)}
                      {event.end && ` - ${formatDate(event.end)}`}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${status.color}`}>
                        {status.label}
                      </span>
                      <span className={`text-[10px] ${priority.color}`}>
                        {priority.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* 底部统计 */}
      <div className="p-3 border-t border-gray-200 text-xs text-gray-400">
        共 {events.length} 个任务，{events.filter((e) => e.status === 'COMPLETED').length} 个已完成
      </div>
    </div>
  )
}
