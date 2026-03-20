import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Users, CalendarCheck, BarChart2,
  CalendarDays, GraduationCap, Menu, X
} from 'lucide-react'
import { useState } from 'react'

const NAV = [
  { to: '/',          label: 'Dashboard',       icon: LayoutDashboard },
  { to: '/students',  label: 'Students',        icon: Users },
  { to: '/attendance',label: 'Mark Attendance', icon: CalendarCheck },
  { to: '/reports',   label: 'Reports',         icon: BarChart2 },
  { to: '/schedule',  label: 'Schedule',        icon: CalendarDays },
]

const NavItem = ({ to, label, icon: Icon, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    end={to === '/'}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
        isActive
          ? 'bg-blue-50 text-blue-700 border border-blue-100'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`
    }
  >
    <Icon size={17} strokeWidth={1.8} />
    {label}
  </NavLink>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 min-h-screen bg-white border-r border-gray-100 px-3 py-5 fixed top-0 left-0 z-10">
        <div className="flex items-center gap-2.5 px-3 pb-6 border-b border-gray-100 mb-4">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <GraduationCap size={16} color="white" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">AttendEase</p>
            <p className="text-xs text-gray-400">Institute Management</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {NAV.map(n => <NavItem key={n.to} {...n} />)}
        </nav>
        <div className="mt-auto pt-4 border-t border-gray-100 px-3">
          <p className="text-xs text-gray-400">v1.0.0 · All data local</p>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden fixed top-0 inset-x-0 z-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center">
            <GraduationCap size={14} color="white" strokeWidth={2} />
          </div>
          <span className="text-sm font-semibold">AttendEase</span>
        </div>
        <button className="btn btn-ghost p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-10 bg-black/30" onClick={() => setOpen(false)}>
          <div className="absolute top-14 left-0 right-0 bg-white border-b border-gray-100 p-3"
               onClick={e => e.stopPropagation()}>
            <nav className="flex flex-col gap-1">
              {NAV.map(n => <NavItem key={n.to} {...n} onClick={() => setOpen(false)} />)}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
