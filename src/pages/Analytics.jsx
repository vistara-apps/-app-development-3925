import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { format, parseISO, subDays, isAfter } from 'date-fns'
import { TrendingUp, Users, Target, Eye, Calendar } from 'lucide-react'

export default function Analytics() {
  const { quizzes, submissions, getSubmissionsByQuiz } = useApp()
  const [selectedQuiz, setSelectedQuiz] = useState('all')
  const [dateRange, setDateRange] = useState('7')

  // Filter submissions by date range
  const cutoffDate = subDays(new Date(), parseInt(dateRange))
  const filteredSubmissions = submissions.filter(sub => 
    isAfter(parseISO(sub.submittedAt), cutoffDate)
  )

  // Calculate metrics
  const totalSubmissions = filteredSubmissions.length
  const uniqueLeads = new Set(filteredSubmissions.map(sub => sub.leadInfo.email)).size
  const avgLeadScore = filteredSubmissions.length > 0 
    ? Math.round(filteredSubmissions.reduce((acc, sub) => acc + sub.leadScore, 0) / filteredSubmissions.length)
    : 0

  // Quiz performance data
  const quizPerformance = quizzes.map(quiz => {
    const quizSubmissions = getSubmissionsByQuiz(quiz.quizId).filter(sub => 
      isAfter(parseISO(sub.submittedAt), cutoffDate)
    )
    return {
      name: quiz.title.length > 20 ? quiz.title.substring(0, 20) + '...' : quiz.title,
      submissions: quizSubmissions.length,
      avgScore: quizSubmissions.length > 0 
        ? Math.round(quizSubmissions.reduce((acc, sub) => acc + sub.leadScore, 0) / quizSubmissions.length)
        : 0
    }
  })

  // Lead segmentation data
  const segmentCounts = filteredSubmissions.reduce((acc, sub) => {
    acc[sub.segment] = (acc[sub.segment] || 0) + 1
    return acc
  }, {})

  const segmentData = Object.entries(segmentCounts).map(([segment, count]) => ({
    name: segment.charAt(0).toUpperCase() + segment.slice(1),
    value: count
  }))

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']

  // Daily submissions chart
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i)
    const daySubmissions = filteredSubmissions.filter(sub => 
      format(parseISO(sub.submittedAt), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    )
    return {
      date: format(date, 'MMM dd'),
      submissions: daySubmissions.length
    }
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Analytics</h1>
          <p className="text-text-secondary mt-2">
            Track your quiz performance and lead generation
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
          
          <select
            value={selectedQuiz}
            onChange={(e) => setSelectedQuiz(e.target.value)}
            className="input"
          >
            <option value="all">All Quizzes</option>
            {quizzes.map(quiz => (
              <option key={quiz.quizId} value={quiz.quizId}>
                {quiz.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Submissions</p>
              <p className="text-3xl font-bold">{totalSubmissions}</p>
            </div>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Eye className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Unique Leads</p>
              <p className="text-3xl font-bold">{uniqueLeads}</p>
            </div>
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
              <Users className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg. Lead Score</p>
              <p className="text-3xl font-bold">{avgLeadScore}</p>
            </div>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Target className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Conversion Rate</p>
              <p className="text-3xl font-bold">
                {quizzes.length > 0 ? Math.round((uniqueLeads / quizzes.length) * 100) / 100 : 0}%
              </p>
            </div>
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Daily Submissions Chart */}
        <div className="card">
          <h2 className="mb-6">Daily Submissions</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={last7Days}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="submissions" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Segmentation */}
        <div className="card">
          <h2 className="mb-6">Lead Segmentation</h2>
          {segmentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={segmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {segmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-72 text-gray-500">
              No segmentation data available
            </div>
          )}
        </div>
      </div>

      {/* Quiz Performance */}
      <div className="card">
        <h2 className="mb-6">Quiz Performance</h2>
        {quizPerformance.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={quizPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="submissions" fill="#3b82f6" name="Submissions" />
              <Bar dataKey="avgScore" fill="#10b981" name="Avg. Score" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No data yet</h3>
            <p className="text-text-secondary">
              Create some quizzes and start collecting submissions to see analytics
            </p>
          </div>
        )}
      </div>

      {/* Recent Submissions */}
      <div className="card">
        <h2 className="mb-6">Recent Submissions</h2>
        {filteredSubmissions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Name</th>
                  <th className="text-left py-2">Email</th>
                  <th className="text-left py-2">Quiz</th>
                  <th className="text-left py-2">Score</th>
                  <th className="text-left py-2">Segment</th>
                  <th className="text-left py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.slice(0, 10).map((submission) => {
                  const quiz = quizzes.find(q => q.quizId === submission.quizId)
                  return (
                    <tr key={submission.submissionId} className="border-b">
                      <td className="py-3">{submission.leadInfo.name}</td>
                      <td className="py-3">{submission.leadInfo.email}</td>
                      <td className="py-3">{quiz?.title || 'Unknown Quiz'}</td>
                      <td className="py-3">{submission.leadScore}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          submission.segment === 'qualified' ? 'bg-green-100 text-green-800' :
                          submission.segment === 'interested' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {submission.segment}
                        </span>
                      </td>
                      <td className="py-3">
                        {format(parseISO(submission.submittedAt), 'MMM dd, yyyy')}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-text-secondary">No submissions found for the selected period</p>
          </div>
        )}
      </div>
    </div>
  )
}