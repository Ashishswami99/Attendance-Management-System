import React, { useMemo } from 'react'
import { Users, CheckCircle2, XCircle, BookOpen, TrendingUp, CalendarDays } from 'lucide-react'
import { getStudents, getAttendance, getLectures, todayStr, formatDate, formatTime, getInitials } from '../utils/localStorage'
import { useApp } from '../context/AppContext'
import { Avatar } from '../components/StudentList'

const StatCard = ({ label, value, icon: Icon, color }) => {
  const colors = {
    blue:    'bg-blue-50 text-blue-600',
    green:   'bg-emerald-50 text-emerald-600',
    red:     'bg-red-50 text-red-500',
    amber:   'bg-amber-50 text-amber-600',
  }
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 mb-1">{label}</p>
          <p className="text-3xl font-semibold text-gray-900">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={18} strokeWidth={1.8} />
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { version } = useApp()
  const today = todayStr()

  const { students, todayAtt, lectures, todayLectures, recentAtt } = useMemo(() => {
    const students      = getStudents()
    const attendance    = getAttendance()
    const lectures      = getLectures()
    const todayAtt      = attendance.filter(a => a.date === today)
    const todayLectures = lectures.filter(l => l.date === today).sort((a, b) => a.time.localeCompare(b.time))
    const recentAtt     = todayAtt.slice(0, 6)
    return { students, todayAtt, lectures, todayLectures, recentAtt }
  }, [version, today])

  const present = todayAtt.filter(a => a.status === 'Present').length
  const absent  = todayAtt.filter(a => a.status === 'Absent').length

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">{formatDate(today)}</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Students" value={students.length} icon={Users}        color="blue"  />
        <StatCard label="Present Today"  value={present}         icon={CheckCircle2} color="green" />
        <StatCard label="Absent Today"   value={absent}          icon={XCircle}      color="red"   />
        <StatCard label="Total Lectures" value={lectures.length} icon={BookOpen}     color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Today's Attendance */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-gray-400" />
            <h2 className="text-sm font-semibold text-gray-900">Today's Attendance</h2>
          </div>
          {recentAtt.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">No attendance marked today yet.</p>
          ) : (
            <div className="space-y-3">
              {recentAtt.map(a => {
                const s = students.find(st => st.id === a.studentId)
                if (!s) return null
                return (
                  <div key={a.studentId} className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={s.name} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">{s.name}</p>
                        <p className="text-xs text-gray-400">{s.course}</p>
                      </div>
                    </div>
                    <span className={`badge ${a.status === 'Present' ? 'badge-present' : 'badge-absent'}`}>
                      {a.status}
                    </span>
                  </div>
                )
              })}
              {todayAtt.length > 6 && (
                <p className="text-xs text-gray-400 pt-1">+{todayAtt.length - 6} more records</p>
              )}
            </div>
          )}
        </div>

        {/* Today's Schedule */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <CalendarDays size={16} className="text-gray-400" />
            <h2 className="text-sm font-semibold text-gray-900">Today's Schedule</h2>
          </div>
          {todayLectures.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">No lectures scheduled today.</p>
          ) : (
            <div className="space-y-3">
              {todayLectures.map(l => (
                <div key={l.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="text-right min-w-[56px]">
                    <p className="text-xs font-semibold text-blue-600">{formatTime(l.time)}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{l.subject}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {l.teacher} · {l.course}{l.room ? ` · ${l.room}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Attendance overview bar */}
      {todayAtt.length > 0 && (
        <div className="card p-5 mt-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-900">Today's Overview</h2>
            <span className="text-xs text-gray-400">{todayAtt.length} of {students.length} marked</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className="h-3 bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${students.length > 0 ? (present / students.length) * 100 : 0}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>{students.length > 0 ? Math.round((present / students.length) * 100) : 0}% attendance rate</span>
            <span>{present}P / {absent}A</span>
          </div>
        </div>
      )}
    </div>
  )
}
