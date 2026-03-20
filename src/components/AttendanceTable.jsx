import React, { useState, useEffect, useMemo } from 'react'
import { Check, X, CheckCircle2, AlertCircle, Save } from 'lucide-react'
import { getStudents, getAttendance, upsertDayAttendance, todayStr, getInitials } from '../utils/localStorage'
import { useApp } from '../context/AppContext'
import { Avatar } from './StudentList'

export default function AttendanceTable() {
  const { refresh } = useApp()
  const [date, setDate]       = useState(todayStr())
  const [course, setCourse]   = useState('')
  const [marks, setMarks]     = useState({})   // { studentId: 'Present' | 'Absent' }
  const [saved, setSaved]     = useState(false)

  const allStudents = useMemo(() => getStudents(), [])
  const courses     = useMemo(() => [...new Set(allStudents.map(s => s.course))].sort(), [allStudents])

  const students = useMemo(() =>
    course ? allStudents.filter(s => s.course === course) : allStudents,
    [allStudents, course]
  )

  // Load existing attendance whenever date or course changes
  useEffect(() => {
    const existing = getAttendance().filter(a => a.date === date)
    const initial  = {}
    students.forEach(s => {
      const rec = existing.find(a => a.studentId === s.id)
      initial[s.id] = rec ? rec.status : 'Present'
    })
    setMarks(initial)
    setSaved(false)
  }, [date, course, students])

  const toggle = (id, status) => {
    setMarks(m => ({ ...m, [id]: status }))
    setSaved(false)
  }

  const markAll = (status) => {
    const next = {}
    students.forEach(s => next[s.id] = status)
    setMarks(next)
    setSaved(false)
  }

  const handleSave = () => {
    const records = students.map(s => ({ studentId: s.id, status: marks[s.id] || 'Present' }))
    upsertDayAttendance(date, records)
    refresh()
    setSaved(true)
  }

  const presentCount = Object.values(marks).filter(v => v === 'Present').length
  const absentCount  = students.length - presentCount

  return (
    <div>
      {/* Filters */}
      <div className="card p-4 mb-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="label">Date</label>
            <input
              type="date" className="input"
              value={date}
              max={todayStr()}
              onChange={e => setDate(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label className="label">Filter by Course</label>
            <select className="input" value={course} onChange={e => setCourse(e.target.value)}>
              <option value="">All courses</option>
              {courses.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Summary bar */}
      {students.length > 0 && (
        <div className="flex items-center gap-4 mb-4 flex-wrap">
          <div className="flex items-center gap-2 text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
            <span className="text-gray-600">{presentCount} Present</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
            <span className="text-gray-600">{absentCount} Absent</span>
          </div>
          <div className="flex gap-2 ml-auto">
            <button className="btn btn-secondary text-xs py-1.5 px-3" onClick={() => markAll('Present')}>
              <CheckCircle2 size={13} /> All Present
            </button>
            <button className="btn btn-secondary text-xs py-1.5 px-3" onClick={() => markAll('Absent')}>
              <AlertCircle size={13} /> All Absent
            </button>
          </div>
        </div>
      )}

      {/* List */}
      <div className="card overflow-hidden mb-4">
        {students.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm">No students found. Add students first.</div>
        ) : (
          <div>
            {students.map((s, i) => (
              <div
                key={s.id}
                className={`flex items-center justify-between px-4 py-3 ${i < students.length - 1 ? 'border-b border-gray-50' : ''} hover:bg-gray-50/50 transition-colors`}
              >
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{s.name}</p>
                    <p className="text-xs text-gray-400">{s.id} · {s.course}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggle(s.id, 'Present')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      marks[s.id] === 'Present'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-white text-gray-400 border-gray-200 hover:border-emerald-200 hover:text-emerald-600'
                    }`}
                  >
                    <Check size={12} strokeWidth={2.5} /> Present
                  </button>
                  <button
                    onClick={() => toggle(s.id, 'Absent')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      marks[s.id] === 'Absent'
                        ? 'bg-red-50 text-red-600 border-red-200'
                        : 'bg-white text-gray-400 border-gray-200 hover:border-red-200 hover:text-red-500'
                    }`}
                  >
                    <X size={12} strokeWidth={2.5} /> Absent
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Save */}
      {students.length > 0 && (
        <div className="flex items-center gap-4">
          <button className="btn btn-primary" onClick={handleSave}>
            <Save size={15} /> Save Attendance
          </button>
          {saved && (
            <span className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
              <CheckCircle2 size={15} /> Saved successfully!
            </span>
          )}
        </div>
      )}
    </div>
  )
}
