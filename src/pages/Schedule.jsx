import React, { useState, useMemo } from 'react'
import { CalendarDays, Trash2, Plus, Clock, BookOpen } from 'lucide-react'
import { getLectures, deleteLecture, formatDate, formatTime } from '../utils/localStorage'
import { useApp } from '../context/AppContext'
import LectureForm from '../components/LectureForm'

export default function Schedule() {
  const { version, refresh } = useApp()
  const [showForm, setShowForm] = useState(false)

  const lectures = useMemo(() => getLectures(), [version])

  const grouped = useMemo(() => {
    const g = {}
    lectures
      .slice()
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
      .forEach(l => {
        if (!g[l.date]) g[l.date] = []
        g[l.date].push(l)
      })
    return g
  }, [lectures])

  const handleDelete = (id) => {
    if (!window.confirm('Remove this lecture?')) return
    deleteLecture(id)
    refresh()
  }

  return (
    <div>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Lecture Scheduler</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage class timetable</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={15} /> Add Lecture
        </button>
      </div>

      {lectures.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-20 text-gray-400">
          <CalendarDays size={40} strokeWidth={1.2} className="mb-3" />
          <p className="text-sm font-medium">No lectures scheduled</p>
          <p className="text-xs mt-1">Click "Add Lecture" to get started</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([date, lecs]) => (
            <div key={date}>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-1">
                {formatDate(date)}
              </p>
              <div className="card overflow-hidden">
                {lecs.map((l, i) => (
                  <div
                    key={l.id}
                    className={`flex items-center gap-4 px-4 py-3.5 ${i < lecs.length - 1 ? 'border-b border-gray-50' : ''} hover:bg-gray-50/50 transition-colors`}
                  >
                    <div className="w-16 text-right flex-shrink-0">
                      <p className="text-xs font-semibold text-blue-600">{formatTime(l.time)}</p>
                    </div>
                    <div className="w-px h-8 bg-gray-200 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{l.subject}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {l.teacher}
                        {l.course && <> · <span className="text-blue-600">{l.course}</span></>}
                        {l.room   && <> · {l.room}</>}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(l.id)}
                      className="btn btn-ghost p-1.5 rounded-md text-red-400 hover:bg-red-50 hover:text-red-600 flex-shrink-0"
                      title="Remove lecture"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && <LectureForm onClose={() => setShowForm(false)} />}
    </div>
  )
}
