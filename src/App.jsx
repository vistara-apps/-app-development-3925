import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navigation from './components/Navigation'
import Dashboard from './pages/Dashboard'
import QuizBuilder from './pages/QuizBuilder'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import LandingPage from './pages/LandingPage'
import QuizEmbed from './pages/QuizEmbed'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/embed/:quizId" element={<QuizEmbed />} />
          <Route path="/app/*" element={
            <div>
              <Navigation />
              <main className="container py-8">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/quiz/:quizId?" element={<QuizBuilder />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </main>
            </div>
          } />
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App