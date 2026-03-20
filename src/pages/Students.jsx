import React from 'react'
import StudentList from '../components/StudentList'

export default function Students() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Students</h1>
        <p className="text-sm text-gray-500 mt-0.5">Manage student records</p>
      </div>
      <StudentList />
    </div>
  )
}
