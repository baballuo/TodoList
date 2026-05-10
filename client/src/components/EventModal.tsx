import { useState, useEffect, useCallback } from 'react'
import { useCalendarStore } from '../store'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Label } from './ui/Label'
import { Select } from './ui/Select'
import { Textarea } from './ui/Textarea'

const COLORS = [
  { value: '#3b82f6', label: '蓝色' },
  { value: '#ef4444', label: '红色' },
  { value: '#22c55e', label: '绿色' },
  { value: '#f59e0b', label: '橙色' },
  { value: '#8b5cf6', label: '紫色' },
  { value: '#06b6d4', label: '青色' },
  { value: '#ec4899', label: '粉色' },
]

function formatDateTimeLocal(dateStr: string) {
  const d = new Date(dateStr)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function addHours(dateStr: string, hours: number) {
  const d = new Date(dateStr)
  d.setHours(d.getHours() + hours)
  return formatDateTimeLocal(d.toISOString())
}

export default function EventModal() {
  const { modalOpen, selectedEvent, selectedDate, createEvent, updateEvent, deleteEvent, closeModal } =
    useCalendarStore()

  const isEdit = !!selectedEvent

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [allDay, setAllDay] = useState(false)
  const [color, setColor] = useState('#3b82f6')
  const [status, setStatus] = useState('TODO')
  const [priority, setPriority] = useState('MEDIUM')
  const [location, setLocation] = useState('')

  const initFields = useCallback(() => {
    if (selectedEvent) {
      setTitle(selectedEvent.title)
      setDescription(selectedEvent.description || '')
      setStart(formatDateTimeLocal(selectedEvent.start))
      setEnd(selectedEvent.end ? formatDateTimeLocal(selectedEvent.end) : '')
      setAllDay(selectedEvent.allDay)
      setColor(selectedEvent.color || '#3b82f6')
      setStatus(selectedEvent.status)
      setPriority(selectedEvent.priority)
      setLocation(selectedEvent.location || '')
    } else if (selectedDate) {
      const s = formatDateTimeLocal(selectedDate)
      setTitle('')
      setDescription('')
      setStart(s)
      setEnd(addHours(s, 1))
      setAllDay(false)
      setColor('#3b82f6')
      setStatus('TODO')
      setPriority('MEDIUM')
      setLocation('')
    }
  }, [selectedEvent, selectedDate])

  useEffect(() => {
    if (modalOpen) initFields()
  }, [modalOpen, initFields])

  // 新建模式下，手动改开始时间时自动同步结束时间（保持 1 小时间隔）
  function handleStartChange(val: string) {
    setStart(val)
    if (!isEdit && val) {
      setEnd(addHours(val, 1))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    e.stopPropagation()
    const eventData = {
      title,
      description: description || undefined,
      start,
      end: end || undefined,
      allDay,
      color,
      status,
      priority,
      location: location || undefined,
    }

    if (isEdit && selectedEvent) {
      await updateEvent(selectedEvent.id, eventData)
    } else {
      await createEvent(eventData as any)
    }
    closeModal()
  }

  async function handleDelete() {
    if (selectedEvent && confirm('确认删除此任务？')) {
      await deleteEvent(selectedEvent.id)
      closeModal()
    }
  }

  function stopPropagation(e: React.MouseEvent | React.PointerEvent) {
    e.stopPropagation()
    e.nativeEvent.stopImmediatePropagation()
  }

  if (!modalOpen) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50"
      onClick={(e) => { e.stopPropagation(); closeModal() }}
      onMouseDown={stopPropagation}
      onPointerDown={stopPropagation}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={stopPropagation}
        onPointerDown={stopPropagation}
      >
        <h2 className="text-lg font-semibold mb-4">{isEdit ? '编辑任务' : '新建任务'}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">标题</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required autoFocus />
          </div>

          <div>
            <Label htmlFor="description">描述</Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="start">开始时间</Label>
              <Input
                id="start"
                type={allDay ? 'date' : 'datetime-local'}
                value={start}
                onChange={(e) => handleStartChange(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="end">结束时间</Label>
              <Input
                id="end"
                type={allDay ? 'date' : 'datetime-local'}
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                placeholder={isEdit ? undefined : '默认 1 小时'}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              id="allDay"
              type="checkbox"
              checked={allDay}
              onChange={(e) => setAllDay(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="allDay">全天任务</Label>
          </div>

          <div>
            <Label>颜色</Label>
            <div className="flex gap-2 mt-1">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${color === c.value ? 'border-gray-800 scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: c.value }}
                  onClick={() => setColor(c.value)}
                  title={c.label}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="status">状态</Label>
              <Select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="TODO">待办</option>
                <option value="IN_PROGRESS">进行中</option>
                <option value="COMPLETED">已完成</option>
                <option value="CANCELLED">已取消</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="priority">优先级</Label>
              <Select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="LOW">低</option>
                <option value="MEDIUM">中</option>
                <option value="HIGH">高</option>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="location">地点</Label>
            <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>

          <div className="flex justify-between pt-2">
            {isEdit && (
              <Button type="button" variant="destructive" onClick={handleDelete}>
                删除
              </Button>
            )}
            <div className="flex gap-2 ml-auto">
              <Button type="button" variant="outline" onClick={closeModal}>
                取消
              </Button>
              <Button type="submit" onClick={(e) => e.stopPropagation()}>
                {isEdit ? '保存' : '创建'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
