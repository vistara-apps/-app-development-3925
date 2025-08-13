import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  Save, 
  Eye, 
  Code, 
  Palette,
  Type,
  Settings as SettingsIcon
} from 'lucide-react'

function SortableQuestion({ question, onUpdate, onDelete, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: question.questionId })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div ref={setNodeRef} style={style} className="card">
      <div className="flex items-start space-x-4">
        <div {...attributes} {...listeners} className="mt-2 cursor-grab">
          <GripVertical className="text-gray-400" size={20} />
        </div>
        {children}
      </div>
    </div>
  )
}

export default function QuizBuilder() {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const { currentQuiz, getQuizById, updateQuiz, createQuiz, setCurrentQuiz } = useApp()
  
  const [quiz, setQuiz] = useState(null)
  const [activeTab, setActiveTab] = useState('questions')
  const [showEmbedModal, setShowEmbedModal] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    if (quizId) {
      const existingQuiz = getQuizById(quizId)
      if (existingQuiz) {
        setQuiz(existingQuiz)
        setCurrentQuiz(existingQuiz)
      } else {
        navigate('/app')
      }
    } else {
      // Create new quiz
      const newQuiz = {
        title: 'Untitled Quiz',
        description: '',
        questions: [],
        branding: {
          primaryColor: '#3b82f6',
          logo: '',
          fontFamily: 'Inter'
        }
      }
      setQuiz(newQuiz)
    }
  }, [quizId])

  const handleSave = () => {
    if (!quiz) return
    
    const embedCode = generateEmbedCode(quiz.quizId || 'new')
    const quizData = { ...quiz, embedCode }
    
    if (quizId) {
      updateQuiz(quizData)
    } else {
      createQuiz(quizData)
      navigate(`/app/quiz/${quizData.quizId || 'new'}`)
    }
  }

  const generateEmbedCode = (id) => {
    const actualId = id === 'new' ? 'demo-quiz' : id
    return `<iframe src="${window.location.origin}/embed/${actualId}" width="100%" height="600" frameborder="0"></iframe>`
  }

  const addQuestion = () => {
    const newQuestion = {
      questionId: `q-${Date.now()}`,
      questionText: 'New Question',
      questionType: 'multiple-choice',
      options: ['Option 1', 'Option 2']
    }
    setQuiz(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion]
    }))
  }

  const updateQuestion = (questionId, updates) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.questionId === questionId ? { ...q, ...updates } : q
      )
    }))
  }

  const deleteQuestion = (questionId) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.questionId !== questionId)
    }))
  }

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (active.id !== over.id) {
      setQuiz(prev => {
        const oldIndex = prev.questions.findIndex(q => q.questionId === active.id)
        const newIndex = prev.questions.findIndex(q => q.questionId === over.id)
        
        return {
          ...prev,
          questions: arrayMove(prev.questions, oldIndex, newIndex)
        }
      })
    }
  }

  const addOption = (questionId) => {
    const question = quiz.questions.find(q => q.questionId === questionId)
    updateQuestion(questionId, {
      options: [...question.options, `Option ${question.options.length + 1}`]
    })
  }

  const updateOption = (questionId, optionIndex, value) => {
    const question = quiz.questions.find(q => q.questionId === questionId)
    const newOptions = [...question.options]
    newOptions[optionIndex] = value
    updateQuestion(questionId, { options: newOptions })
  }

  const deleteOption = (questionId, optionIndex) => {
    const question = quiz.questions.find(q => q.questionId === questionId)
    if (question.options.length <= 2) return // Keep at least 2 options
    const newOptions = question.options.filter((_, index) => index !== optionIndex)
    updateQuestion(questionId, { options: newOptions })
  }

  if (!quiz) return <div>Loading...</div>

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <input
            type="text"
            value={quiz.title}
            onChange={(e) => setQuiz(prev => ({ ...prev, title: e.target.value }))}
            className="text-3xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 p-0"
            placeholder="Quiz Title"
          />
          <textarea
            value={quiz.description}
            onChange={(e) => setQuiz(prev => ({ ...prev, description: e.target.value }))}
            className="mt-2 w-full bg-transparent border-none focus:outline-none focus:ring-0 p-0 text-text-secondary resize-none"
            placeholder="Add a description for your quiz..."
            rows={2}
          />
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => window.open(`/embed/${quiz.quizId || 'demo'}`, '_blank')}
            className="btn-outline"
          >
            <Eye size={18} className="mr-2" />
            Preview
          </button>
          <button
            onClick={() => setShowEmbedModal(true)}
            className="btn-secondary"
          >
            <Code size={18} className="mr-2" />
            Embed
          </button>
          <button
            onClick={handleSave}
            className="btn-primary"
          >
            <Save size={18} className="mr-2" />
            Save
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'questions', label: 'Questions', icon: Type },
            { id: 'design', label: 'Design', icon: Palette },
            { id: 'settings', label: 'Settings', icon: SettingsIcon }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {activeTab === 'questions' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2>Questions</h2>
                <button onClick={addQuestion} className="btn-primary">
                  <Plus size={18} className="mr-2" />
                  Add Question
                </button>
              </div>

              {quiz.questions.length === 0 ? (
                <div className="card text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Type className="text-gray-400" size={32} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No questions yet</h3>
                  <p className="text-text-secondary mb-6">
                    Add your first question to start building your quiz
                  </p>
                  <button onClick={addQuestion} className="btn-primary">
                    Add First Question
                  </button>
                </div>
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={quiz.questions.map(q => q.questionId)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="space-y-4">
                      {quiz.questions.map((question) => (
                        <SortableQuestion
                          key={question.questionId}
                          question={question}
                          onUpdate={updateQuestion}
                          onDelete={deleteQuestion}
                        >
                          <div className="flex-1 space-y-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 mr-4">
                                <input
                                  type="text"
                                  value={question.questionText}
                                  onChange={(e) => updateQuestion(question.questionId, { questionText: e.target.value })}
                                  className="input text-lg font-medium"
                                  placeholder="Enter your question"
                                />
                              </div>
                              <div className="flex items-center space-x-2">
                                <select
                                  value={question.questionType}
                                  onChange={(e) => updateQuestion(question.questionId, { questionType: e.target.value })}
                                  className="input text-sm"
                                >
                                  <option value="multiple-choice">Multiple Choice</option>
                                  <option value="text">Text Input</option>
                                </select>
                                <button
                                  onClick={() => deleteQuestion(question.questionId)}
                                  className="text-red-500 hover:bg-red-50 p-2 rounded-md"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </div>

                            {question.questionType === 'multiple-choice' && (
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-text-secondary">Options:</label>
                                {question.options.map((option, optionIndex) => (
                                  <div key={optionIndex} className="flex items-center space-x-2">
                                    <input
                                      type="text"
                                      value={option}
                                      onChange={(e) => updateOption(question.questionId, optionIndex, e.target.value)}
                                      className="input flex-1"
                                      placeholder={`Option ${optionIndex + 1}`}
                                    />
                                    {question.options.length > 2 && (
                                      <button
                                        onClick={() => deleteOption(question.questionId, optionIndex)}
                                        className="text-red-500 hover:bg-red-50 p-2 rounded-md"
                                      >
                                        <Trash2 size={16} />
                                      </button>
                                    )}
                                  </div>
                                ))}
                                <button
                                  onClick={() => addOption(question.questionId)}
                                  className="text-primary hover:bg-blue-50 px-3 py-2 rounded-md text-sm"
                                >
                                  + Add Option
                                </button>
                              </div>
                            )}
                          </div>
                        </SortableQuestion>
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </div>
          )}

          {activeTab === 'design' && (
            <div className="space-y-6">
              <h2>Design & Branding</h2>
              
              <div className="card space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Primary Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={quiz.branding.primaryColor}
                      onChange={(e) => setQuiz(prev => ({
                        ...prev,
                        branding: { ...prev.branding, primaryColor: e.target.value }
                      }))}
                      className="w-12 h-10 rounded-md border border-gray-300"
                    />
                    <input
                      type="text"
                      value={quiz.branding.primaryColor}
                      onChange={(e) => setQuiz(prev => ({
                        ...prev,
                        branding: { ...prev.branding, primaryColor: e.target.value }
                      }))}
                      className="input flex-1"
                      placeholder="#3b82f6"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Logo URL (optional)
                  </label>
                  <input
                    type="url"
                    value={quiz.branding.logo}
                    onChange={(e) => setQuiz(prev => ({
                      ...prev,
                      branding: { ...prev.branding, logo: e.target.value }
                    }))}
                    className="input"
                    placeholder="https://example.com/logo.png"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Font Family
                  </label>
                  <select
                    value={quiz.branding.fontFamily}
                    onChange={(e) => setQuiz(prev => ({
                      ...prev,
                      branding: { ...prev.branding, fontFamily: e.target.value }
                    }))}
                    className="input"
                  >
                    <option value="Inter">Inter</option>
                    <option value="Arial">Arial</option>
                    <option value="Helvetica">Helvetica</option>
                    <option value="Georgia">Georgia</option>
                    <option value="Times New Roman">Times New Roman</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2>Quiz Settings</h2>
              
              <div className="card space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Quiz Title
                  </label>
                  <input
                    type="text"
                    value={quiz.title}
                    onChange={(e) => setQuiz(prev => ({ ...prev, title: e.target.value }))}
                    className="input"
                    placeholder="Enter quiz title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Description
                  </label>
                  <textarea
                    value={quiz.description}
                    onChange={(e) => setQuiz(prev => ({ ...prev, description: e.target.value }))}
                    className="input"
                    rows={3}
                    placeholder="Describe what this quiz is about..."
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-1">
          <div className="card sticky top-8">
            <h3 className="font-semibold mb-4">Preview</h3>
            <div className="border rounded-lg p-4 bg-gray-50 min-h-[400px]">
              <div style={{ 
                fontFamily: quiz.branding.fontFamily,
                color: quiz.branding.primaryColor 
              }}>
                <h4 className="text-lg font-bold mb-2">{quiz.title || 'Quiz Title'}</h4>
                {quiz.description && (
                  <p className="text-sm text-gray-600 mb-4">{quiz.description}</p>
                )}
                
                {quiz.questions.length > 0 ? (
                  <div className="space-y-4">
                    {quiz.questions.slice(0, 2).map((question, index) => (
                      <div key={question.questionId} className="space-y-2">
                        <p className="font-medium text-sm">
                          {index + 1}. {question.questionText}
                        </p>
                        {question.questionType === 'multiple-choice' && (
                          <div className="space-y-1">
                            {question.options.map((option, optionIndex) => (
                              <label key={optionIndex} className="flex items-center space-x-2 text-xs">
                                <input type="radio" name={`preview-${question.questionId}`} disabled />
                                <span>{option}</span>
                              </label>
                            ))}
                          </div>
                        )}
                        {question.questionType === 'text' && (
                          <input type="text" className="w-full text-xs p-2 border rounded" disabled placeholder="Text answer..." />
                        )}
                      </div>
                    ))}
                    {quiz.questions.length > 2 && (
                      <p className="text-xs text-gray-500">...and {quiz.questions.length - 2} more questions</p>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">No questions added yet</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Embed Modal */}
      {showEmbedModal && (
        <div className="modal-overlay" onClick={() => setShowEmbedModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold mb-4">Embed Your Quiz</h3>
            <p className="text-text-secondary mb-4">
              Copy this code and paste it into your website HTML:
            </p>
            <div className="bg-gray-100 p-4 rounded-lg mb-4">
              <code className="text-sm break-all">
                {generateEmbedCode(quiz.quizId || 'demo')}
              </code>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowEmbedModal(false)}
                className="btn-outline"
              >
                Close
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(generateEmbedCode(quiz.quizId || 'demo'))
                  alert('Embed code copied to clipboard!')
                }}
                className="btn-primary"
              >
                Copy Code
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}