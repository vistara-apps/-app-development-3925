import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BarChart3, Settings, PlusCircle, Home } from 'lucide-react'

export default function Navigation() {
  const location = useLocation()
  
  const navItems = [
    { path: '/app', icon: Home, label: 'Dashboard' },
    { path: '/app/quiz', icon: PlusCircle, label: 'Create Quiz' },
    { path: '/app/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/app/settings', icon: Settings, label: 'Settings' }
  ]

  return (
    <nav className="bg-surface shadow-card border-b">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <Link to="/app" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <span className="text-xl font-bold text-text-primary">QuizFlow</span>
          </Link>
          
          <div className="flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path || 
                (item.path === '/app/quiz' && location.pathname.startsWith('/app/quiz'))
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="caption text-text-secondary">demo@quizflow.com</span>
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">D</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}