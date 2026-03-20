import React from 'react'
import AttendanceTable from '../components/AttendanceTable'

export default function Attendance() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Mark Attendance</h1>
        <p className="text-sm text-gray-500 mt-0.5">Record daily student presence</p>
      </div>
      <AttendanceTable />
    </div>
  )
}
