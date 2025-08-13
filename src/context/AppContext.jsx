import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'demo@quizflow.com',
    subscriptionPlan: 'basic',
    createdAt: new Date().toISOString()
  },
  quizzes: [],
  submissions: [],
  currentQuiz: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_QUIZZES':
      return { ...state, quizzes: action.payload }
    
    case 'ADD_QUIZ':
      const newQuiz = {
        quizId: uuidv4(),
        userId: state.user.userId,
        title: action.payload.title || 'Untitled Quiz',
        description: action.payload.description || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        embedCode: '',
        questions: [],
        branding: {
          primaryColor: '#3b82f6',
          logo: '',
          fontFamily: 'Inter'
        }
      }
      const updatedQuizzes = [...state.quizzes, newQuiz]
      localStorage.setItem('quizflow_quizzes', JSON.stringify(updatedQuizzes))
      return { ...state, quizzes: updatedQuizzes, currentQuiz: newQuiz }
    
    case 'UPDATE_QUIZ':
      const updatedQuizzesList = state.quizzes.map(quiz => 
        quiz.quizId === action.payload.quizId 
          ? { ...quiz, ...action.payload, updatedAt: new Date().toISOString() }
          : quiz
      )
      localStorage.setItem('quizflow_quizzes', JSON.stringify(updatedQuizzesList))
      const updatedCurrentQuiz = updatedQuizzesList.find(q => q.quizId === action.payload.quizId)
      return { 
        ...state, 
        quizzes: updatedQuizzesList, 
        currentQuiz: state.currentQuiz?.quizId === action.payload.quizId ? updatedCurrentQuiz : state.currentQuiz
      }
    
    case 'DELETE_QUIZ':
      const filteredQuizzes = state.quizzes.filter(quiz => quiz.quizId !== action.payload)
      localStorage.setItem('quizflow_quizzes', JSON.stringify(filteredQuizzes))
      return { 
        ...state, 
        quizzes: filteredQuizzes,
        currentQuiz: state.currentQuiz?.quizId === action.payload ? null : state.currentQuiz
      }
    
    case 'SET_CURRENT_QUIZ':
      return { ...state, currentQuiz: action.payload }
    
    case 'ADD_SUBMISSION':
      const newSubmission = {
        submissionId: uuidv4(),
        quizId: action.payload.quizId,
        submittedAt: new Date().toISOString(),
        leadInfo: action.payload.leadInfo,
        answers: action.payload.answers,
        leadScore: action.payload.leadScore || 0,
        segment: action.payload.segment || 'unqualified'
      }
      const updatedSubmissions = [...state.submissions, newSubmission]
      localStorage.setItem('quizflow_submissions', JSON.stringify(updatedSubmissions))
      return { ...state, submissions: updatedSubmissions }
    
    case 'SET_SUBMISSIONS':
      return { ...state, submissions: action.payload }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    // Load data from localStorage
    const storedQuizzes = localStorage.getItem('quizflow_quizzes')
    const storedSubmissions = localStorage.getItem('quizflow_submissions')
    
    if (storedQuizzes) {
      dispatch({ type: 'SET_QUIZZES', payload: JSON.parse(storedQuizzes) })
    }
    
    if (storedSubmissions) {
      dispatch({ type: 'SET_SUBMISSIONS', payload: JSON.parse(storedSubmissions) })
    }
  }, [])

  const value = {
    ...state,
    dispatch,
    
    // Helper functions
    createQuiz: (quizData) => dispatch({ type: 'ADD_QUIZ', payload: quizData }),
    updateQuiz: (quizData) => dispatch({ type: 'UPDATE_QUIZ', payload: quizData }),
    deleteQuiz: (quizId) => dispatch({ type: 'DELETE_QUIZ', payload: quizId }),
    setCurrentQuiz: (quiz) => dispatch({ type: 'SET_CURRENT_QUIZ', payload: quiz }),
    submitQuizResponse: (submission) => dispatch({ type: 'ADD_SUBMISSION', payload: submission }),
    
    getQuizById: (quizId) => state.quizzes.find(quiz => quiz.quizId === quizId),
    getSubmissionsByQuiz: (quizId) => state.submissions.filter(sub => sub.quizId === quizId)
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}