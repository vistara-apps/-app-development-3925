import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function QuizEmbed() {
  const { quizId } = useParams()
  const { getQuizById, submitQuizResponse } = useApp()
  
  const [quiz, setQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [leadInfo, setLeadInfo] = useState({ name: '', email: '' })
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [currentAnswer, setCurrentAnswer] = useState('')

  useEffect(() => {
    const foundQuiz = getQuizById(quizId)
    if (foundQuiz) {
      setQuiz(foundQuiz)
    } else {
      // Demo quiz for preview
      setQuiz({
        quizId: 'demo',
        title: 'Demo Quiz',
        description: 'This is a sample quiz to demonstrate the embed functionality.',
        questions: [
          {
            questionId: 'demo-1',
            questionText: 'What type of business do you run?',
            questionType: 'multiple-choice',
            options: ['E-commerce', 'SaaS', 'Consulting', 'Other']
          },
          {
            questionId: 'demo-2',
            questionText: 'What is your biggest marketing challenge?',
            questionType: 'multiple-choice',
            options: ['Lead Generation', 'Customer Retention', 'Brand Awareness', 'Conversion Optimization']
          }
        ],
        branding: {
          primaryColor: '#3b82f6',
          logo: '',
          fontFamily: 'Inter'
        }
      })
    }
  }, [quizId])

  const handleAnswer = (answer) => {
    const questionId = quiz.questions[currentQuestion].questionId
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
    setCurrentAnswer(answer)
  }

  const nextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setCurrentAnswer(answers[quiz.questions[currentQuestion + 1]?.questionId] || '')
    } else {
      setShowLeadForm(true)
    }
  }

  const submitQuiz = () => {
    // Calculate lead score based on answers
    let leadScore = 0
    let segment = 'unqualified'
    
    Object.values(answers).forEach(answer => {
      if (typeof answer === 'string' && answer.length > 0) {
        leadScore += 10
      }
    })
    
    if (leadScore >= 20) segment = 'qualified'
    if (leadScore >= 15) segment = 'interested'

    const submission = {
      quizId: quiz.quizId,
      leadInfo,
      answers,
      leadScore,
      segment
    }

    submitQuizResponse(submission)
    setCompleted(true)
  }

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading quiz...</p>
        </div>
      </div>
    )
  }

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100

  return (
    <div 
      className="min-h-screen bg-gray-50 py-8"
      style={{ fontFamily: quiz.branding.fontFamily }}
    >
      <div className="max-w-2xl mx-auto px-4">
        {!showLeadForm && !completed && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Header */}
            <div className="text-center mb-8">
              {quiz.branding.logo && (
                <img src={quiz.branding.logo} alt="Logo" className="h-12 mx-auto mb-4" />
              )}
              <h1 className="text-2xl font-bold mb-2" style={{ color: quiz.branding.primaryColor }}>
                {quiz.title}
              </h1>
              {quiz.description && (
                <p className="text-gray-600">{quiz.description}</p>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: quiz.branding.primaryColor,
                    width: `${progress}%`
                  }}
                ></div>
              </div>
            </div>

            {/* Question */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-6">
                {quiz.questions[currentQuestion].questionText}
              </h2>

              {quiz.questions[currentQuestion].questionType === 'multiple-choice' && (
                <div className="space-y-3">
                  {quiz.questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswer(option)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        currentAnswer === option
                          ? 'border-2 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                      style={{
                        borderColor: currentAnswer === option ? quiz.branding.primaryColor : undefined
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {quiz.questions[currentQuestion].questionType === 'text' && (
                <textarea
                  value={currentAnswer}
                  onChange={(e) => {
                    setCurrentAnswer(e.target.value)
                    handleAnswer(e.target.value)
                  }}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  rows={4}
                  placeholder="Type your answer here..."
                />
              )}
            </div>

            {/* Next Button */}
            <div className="flex justify-end">
              <button
                onClick={nextQuestion}
                disabled={!currentAnswer}
                className="px-6 py-3 rounded-lg text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: currentAnswer ? quiz.branding.primaryColor : '#ccc'
                }}
              >
                {currentQuestion < quiz.questions.length - 1 ? (
                  <>
                    Next Question <ArrowRight size={18} className="ml-2 inline" />
                  </>
                ) : (
                  'Complete Quiz'
                )}
              </button>
            </div>
          </div>
        )}

        {/* Lead Form */}
        {showLeadForm && !completed && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2" style={{ color: quiz.branding.primaryColor }}>
                Almost Done!
              </h2>
              <p className="text-gray-600">
                Enter your details below to see your results
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={leadInfo.name}
                  onChange={(e) => setLeadInfo(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={leadInfo.email}
                  onChange={(e) => setLeadInfo(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email address"
                  required
                />
              </div>
            </div>

            <button
              onClick={submitQuiz}
              disabled={!leadInfo.name || !leadInfo.email}
              className="w-full py-3 rounded-lg text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: leadInfo.name && leadInfo.email ? quiz.branding.primaryColor : '#ccc'
              }}
            >
              Get My Results
            </button>
          </div>
        )}

        {/* Completion */}
        {completed && (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="text-green-500" size={32} />
            </div>
            
            <h2 className="text-2xl font-bold mb-4" style={{ color: quiz.branding.primaryColor }}>
              Thank You, {leadInfo.name}!
            </h2>
            
            <p className="text-gray-600 mb-6">
              Your responses have been submitted successfully. We'll be in touch soon with personalized recommendations based on your answers.
            </p>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">
                Powered by <span className="font-semibold">QuizFlow</span> - Create your own branded quizzes
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}