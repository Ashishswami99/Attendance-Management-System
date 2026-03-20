import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { addLecture, todayStr } from '../utils/localStorage'
import { useApp } from '../context/AppContext'

const EMPTY = { subject: '', teacher: '', date: '', time: '', course: '', room: '' }

export default function LectureForm({ onClose }) {
  const { refresh } = useApp()
  const [form, setForm]     = useState({ ...EMPTY, date: todayStr(), time: '09:00' })
  const [errors, setErrors] = useState({})

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.teacher.trim()) e.teacher = 'Teacher is required'
    if (!form.date)           e.date    = 'Date is required'
    if (!form.time)           e.time    = 'Time is required'
    if (!form.course.trim())  e.course  = 'Course is required'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    addLecture(form)
    refresh()
    onClose()
  }

  const Field = ({ id, label, type = 'text', placeholder }) => (
    <div>
      <label className="label">{label}</label>
      <input
        id={id} type={type} placeholder={placeholder}
        value={form[id] ?? ''}
        onChange={ev => set(id, ev.target.value)}
        className={`input ${errors[id] ? 'border-red-400' : ''}`}
      />
      {errors[id] && <p className="text-red-500 text-xs mt-1">{errors[id]}</p>}
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Schedule a Lecture</h2>
          <button onClick={onClose} className="btn btn-ghost p-1.5 rounded-lg">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Field id="subject" label="Subject *" placeholder="e.g. React Fundamentals" />
          </div>
          <Field id="teacher"  label="Teacher *"         placeholder="e.g. Mr. Sharma" />
          <Field id="course"   label="Course *"          placeholder="e.g. BSc IT" />
          <Field id="date"     label="Date *"            type="date" />
          <Field id="time"     label="Time *"            type="time" />
          <div className="col-span-2">
            <label className="label">Room (optional)</label>
            <input
              className="input"
              placeholder="e.g. Room 201"
              value={form.room}
              onChange={e => set('room', e.target.value)}
            />
          </div>
          <div className="col-span-2 flex gap-3 justify-end pt-2">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">Add Lecture</button>
          </div>
        </form>
      </div>
    </div>
  )
}
