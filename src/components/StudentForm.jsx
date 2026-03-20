import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { addStudent, updateStudent, getStudents } from '../utils/localStorage'
import { useApp } from '../context/AppContext'

const EMPTY = { id: '', name: '', course: '', email: '', phone: '' }

// ⚠️ Field MUST live outside StudentForm so React never remounts inputs on re-render.
// Defining a component inside another component causes it to be treated as a new
// component type every render — React unmounts + remounts it, killing focus.
const Field = ({ fieldId, label, type = 'text', placeholder, disabled, value, onChange, error }) => (
  <div>
    <label htmlFor={fieldId} className="label">{label}</label>
    <input
      id={fieldId}
      type={type}
      placeholder={placeholder}
      disabled={disabled}
      value={value}
      onChange={onChange}
      className={`input ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''} ${disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : ''}`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
)

export default function StudentForm({ student = null, onClose }) {
  const { refresh } = useApp()
  const [form, setForm]     = useState(EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(student ? { ...student } : EMPTY)
    setErrors({})
  }, [student])

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.id.trim())    e.id    = 'Student ID is required'
    if (!form.name.trim())  e.name  = 'Name is required'
    if (!form.course.trim()) e.course = 'Course is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))     e.phone = '10-digit phone required'
    if (!student && getStudents().find(s => s.id === form.id.trim())) e.id = 'Student ID already exists'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    if (student) {
      updateStudent(student.id, form)
    } else {
      addStudent({ ...form, id: form.id.trim() })
    }
    refresh()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">
            {student ? 'Edit Student' : 'Add New Student'}
          </h2>
          <button onClick={onClose} className="btn btn-ghost p-1.5 rounded-lg">
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-2 gap-4">
          <Field fieldId="id"     label="Student ID *"  placeholder="e.g. S101"          disabled={!!student} value={form.id}     onChange={e => set('id', e.target.value)}     error={errors.id} />
          <Field fieldId="name"   label="Full Name *"   placeholder="e.g. Rahul Sharma"                       value={form.name}   onChange={e => set('name', e.target.value)}   error={errors.name} />
          <Field fieldId="course" label="Course *"      placeholder="e.g. BSc IT"                             value={form.course} onChange={e => set('course', e.target.value)} error={errors.course} />
          <Field fieldId="email"  label="Email *"       placeholder="email@example.com"  type="email"         value={form.email}  onChange={e => set('email', e.target.value)}  error={errors.email} />
          <Field fieldId="phone"  label="Phone Number *" placeholder="10-digit number"                        value={form.phone}  onChange={e => set('phone', e.target.value)}  error={errors.phone} />

          <div className="col-span-2 flex gap-3 justify-end pt-2">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">
              {student ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
