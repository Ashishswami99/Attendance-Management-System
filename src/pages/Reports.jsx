import React, { useState, useMemo } from 'react'
import { getStudents, getAttendance, todayStr, formatDate, getAttendanceStats } from '../utils/localStorage'
import { useApp } from '../context/AppContext'
import { Avatar } from '../components/StudentList'
import { BarChart2, Calendar } from 'lucide-react'

const PctBar = ({ pct }) => {
  const color = pct >= 75 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-red-500'
  const text  = pct >= 75 ? 'text-emerald-700' : pct >= 50 ? 'text-amber-700' : 'text-red-600'
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
        <div className={`h-2 rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`text-xs font-semibold w-9 text-right ${text}`}>{pct}%</span>
    </div>
  )
}

function StudentReport() {
  const { version } = useApp()
  const [course, setCourse] = useState('')

  const students = useMemo(() => getStudents(), [version])
  const courses  = useMemo(() => [...new Set(students.map(s => s.course))].sort(), [students])
  const filtered = useMemo(() =>
    course ? students.filter(s => s.course === course) : students,
    [students, course]
  )

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <select className="input w-48" value={course} onChange={e => setCourse(e.target.value)}>
          <option value="">All courses</option>
          {courses.map(c => <option key={c}>{c}</option>)}
        </select>
        <span className="text-sm text-gray-500">{filtered.length} students</span>
      </div>

      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm">No students found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="th">Student</th>
                  <th className="th">Course</th>
                  <th className="th text-center">Present</th>
                  <th className="th text-center">Absent</th>
                  <th className="th text-center">Total</th>
                  <th className="th" style={{ minWidth: 160 }}>Attendance</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => {
                  const { present, absent, total, pct } = getAttendanceStats(s.id)
                  return (
                    <tr key={s.id} className="hover:bg-gray-50/50">
                      <td className="td">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={s.name} size="sm" />
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{s.name}</p>
                            <p className="text-xs text-gray-400">{s.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="td">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">{s.course}</span>
                      </td>
                      <td className="td text-center text-emerald-600 font-medium">{present}</td>
                      <td className="td text-center text-red-500 font-medium">{absent}</td>
                      <td className="td text-center text-gray-500">{total}</td>
                      <td className="td" style={{ minWidth: 160 }}>
                        {total > 0 ? <PctBar pct={pct} /> : <span className="text-xs text-gray-400">No records</span>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function DateReport() {
  const { version } = useApp()
  const [date, setDate] = useState(todayStr())

  const students   = useMemo(() => getStudents(), [version])
  const attendance = useMemo(() => getAttendance().filter(a => a.date === date), [version, date])

  const presentCount = attendance.filter(a => a.status === 'Present').length
  const absentCount  = attendance.filter(a => a.status === 'Absent').length
  const unmarked     = students.length - attendance.length

  return (
    <div>
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <input
          type="date" className="input w-44"
          value={date}
          max={todayStr()}
          onChange={e => setDate(e.target.value)}
        />
        {attendance.length > 0 && (
          <div className="flex gap-3 text-sm">
            <span className="text-emerald-600 font-medium">✓ {presentCount} Present</span>
            <span className="text-red-500 font-medium">✗ {absentCount} Absent</span>
            {unmarked > 0 && <span className="text-gray-400">{unmarked} unmarked</span>}
          </div>
        )}
      </div>

      <div className="card overflow-hidden">
        {students.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm">No students found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="th">Student</th>
                  <th className="th">Course</th>
                  <th className="th">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => {
                  const rec    = attendance.find(a => a.studentId === s.id)
                  const status = rec ? rec.status : 'Not Marked'
                  return (
                    <tr key={s.id} className="hover:bg-gray-50/50">
                      <td className="td">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={s.name} size="sm" />
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{s.name}</p>
                            <p className="text-xs text-gray-400">{s.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="td">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">{s.course}</span>
                      </td>
                      <td className="td">
                        <span className={`badge ${
                          status === 'Present' ? 'badge-present' :
                          status === 'Absent'  ? 'badge-absent'  :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Reports() {
  const [tab, setTab] = useState('student')

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Attendance Reports</h1>
        <p className="text-sm text-gray-500 mt-0.5">Analytics and summaries</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
        <button
          onClick={() => setTab('student')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'student' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <BarChart2 size={14} /> By Student
        </button>
        <button
          onClick={() => setTab('date')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === 'date' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Calendar size={14} /> By Date
        </button>
      </div>

      {tab === 'student' ? <StudentReport /> : <DateReport />}
    </div>
  )
}
