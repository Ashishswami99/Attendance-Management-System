import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { seedIfEmpty } from './utils/localStorage'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Attendance from './pages/Attendance'
import Reports from './pages/Reports'
import Schedule from './pages/Schedule'

export default function App() {
  useEffect(() => { seedIfEmpty() }, [])

  return (
    <AppProvider>
      <div className="flex min-h-screen bg-gray-50">
        <Navbar />
        {/* Offset for fixed sidebar on desktop, top bar on mobile */}
        <main className="flex-1 md:ml-56 pt-14 md:pt-0">
          <div className="max-w-5xl mx-auto px-4 py-6">
            <Routes>
              <Route path="/"           element={<Dashboard />} />
              <Route path="/students"   element={<Students />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/reports"    element={<Reports />} />
              <Route path="/schedule"   element={<Schedule />} />
            </Routes>
          </div>
        </main>
      </div>
    </AppProvider>
  )
}
