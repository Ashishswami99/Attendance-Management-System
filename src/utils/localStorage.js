// ─── Keys ────────────────────────────────────────────────────────────────────
const KEYS = {
  STUDENTS:   'ae_students',
  ATTENDANCE: 'ae_attendance',
  LECTURES:   'ae_lectures',
}

// ─── Generic helpers ──────────────────────────────────────────────────────────
const get  = (key) => { try { return JSON.parse(localStorage.getItem(key)) ?? [] } catch { return [] } }
const save = (key, data) => localStorage.setItem(key, JSON.stringify(data))

// ─── Students ─────────────────────────────────────────────────────────────────
export const getStudents    = ()       => get(KEYS.STUDENTS)
export const saveStudents   = (data)   => save(KEYS.STUDENTS, data)
export const addStudent     = (s)      => saveStudents([...getStudents(), s])
export const updateStudent  = (id, s)  => saveStudents(getStudents().map(x => x.id === id ? { ...x, ...s } : x))
export const deleteStudent  = (id)     => saveStudents(getStudents().filter(x => x.id !== id))

// ─── Attendance ───────────────────────────────────────────────────────────────
export const getAttendance  = ()       => get(KEYS.ATTENDANCE)
export const saveAttendance = (data)   => save(KEYS.ATTENDANCE, data)

/** Upsert attendance records for a given date (array of { studentId, status }) */
export const upsertDayAttendance = (date, records) => {
  const existing = getAttendance().filter(a => a.date !== date)
  const newRecs   = records.map(r => ({ date, studentId: r.studentId, status: r.status }))
  saveAttendance([...existing, ...newRecs])
}

// ─── Lectures ─────────────────────────────────────────────────────────────────
export const getLectures    = ()       => get(KEYS.LECTURES)
export const saveLectures   = (data)   => save(KEYS.LECTURES, data)
export const addLecture     = (l)      => {
  const existing = getLectures()
  const id = existing.length ? Math.max(...existing.map(x => x.id)) + 1 : 1
  saveLectures([...existing, { ...l, id }])
}
export const deleteLecture  = (id)     => saveLectures(getLectures().filter(x => x.id !== id))

// ─── Seed demo data ───────────────────────────────────────────────────────────
export const seedIfEmpty = () => {
  if (getStudents().length === 0) {
    saveStudents([
      { id: 'S101', name: 'Rahul Sharma',  course: 'BSc IT', email: 'rahul@example.com',  phone: '9876543210' },
      { id: 'S102', name: 'Priya Patel',   course: 'BCA',    email: 'priya@example.com',   phone: '9123456789' },
      { id: 'S103', name: 'Amit Verma',    course: 'BSc IT', email: 'amit@example.com',    phone: '9988776655' },
      { id: 'S104', name: 'Sneha Gupta',   course: 'MCA',    email: 'sneha@example.com',   phone: '9012345678' },
      { id: 'S105', name: 'Vikram Singh',  course: 'BCA',    email: 'vikram@example.com',  phone: '9871234560' },
      { id: 'S106', name: 'Anjali Mehta',  course: 'MCA',    email: 'anjali@example.com',  phone: '9765432100' },
    ])
  }
  if (getLectures().length === 0) {
    const today = todayStr()
    saveLectures([
      { id: 1, subject: 'React Fundamentals', teacher: 'Mr. Sharma', date: today, time: '10:00', course: 'BSc IT', room: 'Room 101' },
      { id: 2, subject: 'Database Systems',   teacher: 'Ms. Joshi',  date: today, time: '12:00', course: 'BCA',    room: 'Room 202' },
      { id: 3, subject: 'Python Programming', teacher: 'Mr. Gupta',  date: today, time: '14:00', course: 'MCA',    room: 'Room 301' },
    ])
  }
  if (getAttendance().length === 0) {
    const today = todayStr()
    saveAttendance([
      { date: today, studentId: 'S101', status: 'Present' },
      { date: today, studentId: 'S102', status: 'Present' },
      { date: today, studentId: 'S103', status: 'Absent'  },
      { date: today, studentId: 'S104', status: 'Present' },
      { date: today, studentId: 'S105', status: 'Absent'  },
      { date: today, studentId: 'S106', status: 'Present' },
    ])
  }
}

// ─── Date helpers ─────────────────────────────────────────────────────────────
export const todayStr = () => new Date().toISOString().split('T')[0]

export const formatDate = (dateStr) =>
  new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  })

export const formatTime = (timeStr) => {
  if (!timeStr) return ''
  const [h, m] = timeStr.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h > 12 ? h - 12 : h || 12}:${String(m).padStart(2, '0')} ${ampm}`
}

export const getInitials = (name = '') =>
  name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()

export const getAttendanceStats = (studentId) => {
  const records = getAttendance().filter(a => a.studentId === studentId)
  const present  = records.filter(a => a.status === 'Present').length
  const total    = records.length
  const pct      = total > 0 ? Math.round((present / total) * 100) : 0
  return { present, absent: total - present, total, pct }
}
