import React, { useState, useMemo } from 'react'
import { Pencil, Trash2, Search, UserPlus, GraduationCap } from 'lucide-react'
import { getStudents, deleteStudent, getInitials, getAttendanceStats } from '../utils/localStorage'
import { useApp } from '../context/AppContext'
import StudentForm from './StudentForm'

const Avatar = ({ name, size = 'md' }) => {
  const colors = [
    'bg-blue-100 text-blue-700', 'bg-violet-100 text-violet-700',
    'bg-emerald-100 text-emerald-700', 'bg-amber-100 text-amber-700',
    'bg-rose-100 text-rose-700', 'bg-cyan-100 text-cyan-700',
  ]
  const color = colors[name.charCodeAt(0) % colors.length]
  const sz = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm'
  return (
    <div className={`${sz} rounded-full ${color} flex items-center justify-center font-semibold flex-shrink-0`}>
      {getInitials(name)}
    </div>
  )
}

export { Avatar }

export default function StudentList() {
  const { version, refresh } = useApp()
  const [search, setSearch]     = useState('')
  const [course, setCourse]     = useState('')
  const [editing, setEditing]   = useState(null)
  const [showForm, setShowForm] = useState(false)

  const allStudents = useMemo(() => getStudents(), [version])
  const courses     = useMemo(() => [...new Set(allStudents.map(s => s.course))].sort(), [allStudents])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return allStudents.filter(s => {
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
      const matchCourse = !course || s.course === course
      return matchSearch && matchCourse
    })
  }, [allStudents, search, course])

  const handleDelete = (id) => {
    if (!window.confirm('Delete this student? Their attendance records will remain.')) return
    deleteStudent(id)
    refresh()
  }

  const openEdit = (student) => { setEditing(student); setShowForm(true) }
  const openAdd  = ()         => { setEditing(null);    setShowForm(true) }
  const closeForm = ()        => { setShowForm(false);  setEditing(null) }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-9"
            placeholder="Search by name, ID or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          className="input w-full sm:w-44"
          value={course}
          onChange={e => setCourse(e.target.value)}
        >
          <option value="">All courses</option>
          {courses.map(c => <option key={c}>{c}</option>)}
        </select>
        <button className="btn btn-primary whitespace-nowrap" onClick={openAdd}>
          <UserPlus size={15} /> Add Student
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <GraduationCap size={36} strokeWidth={1.2} className="mb-3" />
            <p className="text-sm font-medium">No students found</p>
            <p className="text-xs mt-1">Try adjusting your search or add a new student</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="th">Student</th>
                  <th className="th">ID</th>
                  <th className="th">Course</th>
                  <th className="th hidden md:table-cell">Email</th>
                  <th className="th hidden lg:table-cell">Phone</th>
                  <th className="th hidden lg:table-cell">Attendance</th>
                  <th className="th text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => {
                  const stats = getAttendanceStats(s.id)
                  const pctColor = stats.pct >= 75 ? 'text-emerald-600' : stats.pct >= 50 ? 'text-amber-600' : 'text-red-500'
                  return (
                    <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="td">
                        <div className="flex items-center gap-3">
                          <Avatar name={s.name} />
                          <span className="font-medium text-gray-900">{s.name}</span>
                        </div>
                      </td>
                      <td className="td">
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs font-mono">{s.id}</span>
                      </td>
                      <td className="td">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">{s.course}</span>
                      </td>
                      <td className="td hidden md:table-cell text-gray-500">{s.email}</td>
                      <td className="td hidden lg:table-cell text-gray-500">{s.phone}</td>
                      <td className="td hidden lg:table-cell">
                        {stats.total > 0
                          ? <span className={`text-sm font-semibold ${pctColor}`}>{stats.pct}%</span>
                          : <span className="text-xs text-gray-400">No records</span>
                        }
                      </td>
                      <td className="td text-right">
                        <button onClick={() => openEdit(s)} className="btn btn-ghost p-1.5 rounded-md mr-1" title="Edit">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(s.id)} className="btn btn-ghost p-1.5 rounded-md text-red-500 hover:bg-red-50" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Count */}
      <p className="text-xs text-gray-400 mt-3">{filtered.length} of {allStudents.length} students</p>

      {/* Modal */}
      {showForm && <StudentForm student={editing} onClose={closeForm} />}
    </div>
  )
}
