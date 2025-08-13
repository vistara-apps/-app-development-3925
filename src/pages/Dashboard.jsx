import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { PlusCircle, BarChart3, Users, Eye, Edit, Trash2, ExternalLink } from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard() {
  const { quizzes, submissions, deleteQuiz, getSubmissionsByQuiz } = useApp()

  const totalQuizzes = quizzes.length
  const totalSubmissions = submissions.length
  const avgCompletionRate = totalQuizzes > 0 ? Math.round((totalSubmissions / totalQuizzes) * 10) / 10 : 0

  const handleDeleteQuiz = (quizId, quizTitle) => {
    if (window.confirm(`Are you sure you want to delete "${quizTitle}"? This action cannot be undone.`)) {
      deleteQuiz(quizId)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Dashboard</h1>
          <p className="text-text-secondary mt-2">
            Manage your quizzes and track performance
          </p>
        </div>
        <Link to="/app/quiz" className="btn-primary">
          <PlusCircle size={20} className="mr-2" />
          Create Quiz
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Quizzes</p>
              <p className="text-3xl font-bold">{totalQuizzes}</p>
            </div>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Submissions</p>
              <p className="text-3xl font-bold">{totalSubmissions}</p>
            </div>
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
              <Users className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg. Responses/Quiz</p>
              <p className="text-3xl font-bold">{avgCompletionRate}</p>
            </div>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Eye className="text-white" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Quizzes List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2>Your Quizzes</h2>
          <Link to="/app/analytics" className="text-primary hover:underline">
            View All Analytics
          </Link>
        </div>

        {quizzes.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlusCircle className="text-gray-400" size={32} />
            </div>
            <h3 className="text-lg font-semibold mb-2">No quizzes yet</h3>
            <p className="text-text-secondary mb-6">
              Create your first quiz to start capturing leads
            </p>
            <Link to="/app/quiz" className="btn-primary">
              Create Your First Quiz
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {quizzes.map((quiz) => {
              const submissionCount = getSubmissionsByQuiz(quiz.quizId).length
              
              return (
                <div key={quiz.quizId} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{quiz.title}</h3>
                      <p className="text-text-secondary text-sm mb-2">{quiz.description || 'No description'}</p>
                      <div className="flex items-center space-x-4 text-sm text-text-secondary">
                        <span>Created {format(new Date(quiz.createdAt), 'MMM d, yyyy')}</span>
                        <span>{quiz.questions.length} questions</span>
                        <span>{submissionCount} submissions</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Link 
                        to={`/embed/${quiz.quizId}`}
                        target="_blank"
                        className="p-2 text-text-secondary hover:text-primary hover:bg-gray-100 rounded-md transition-colors"
                        title="View Quiz"
                      >
                        <ExternalLink size={18} />
                      </Link>
                      <Link 
                        to={`/app/quiz/${quiz.quizId}`}
                        className="p-2 text-text-secondary hover:text-primary hover:bg-gray-100 rounded-md transition-colors"
                        title="Edit Quiz"
                      >
                        <Edit size={18} />
                      </Link>
                      <button
                        onClick={() => handleDeleteQuiz(quiz.quizId, quiz.title)}
                        className="p-2 text-text-secondary hover:text-red-500 hover:bg-gray-100 rounded-md transition-colors"
                        title="Delete Quiz"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}