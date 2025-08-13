import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Globe, Target, BarChart } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="bg-surface shadow-sm">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Q</span>
              </div>
              <span className="text-xl font-bold text-text-primary">QuizFlow</span>
            </div>
            <Link to="/app" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="py-20 text-center">
          <div className="container">
            <h1 className="text-6xl font-extrabold text-text-primary mb-6">
              Build & Embed Branded Quizzes<br />
              <span className="text-primary">Seamlessly</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              Create engaging, branded quizzes that capture and qualify leads instantly. 
              No coding required – just drag, drop, and embed.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Link to="/app" className="btn-primary text-lg px-8 py-3">
                Start Building Free <ArrowRight className="ml-2" size={20} />
              </Link>
              <a href="#features" className="btn-outline text-lg px-8 py-3">
                See Features
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 bg-gray-50">
          <div className="container">
            <h2 className="text-center mb-12">Everything You Need to Capture Quality Leads</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="card text-center">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-white" size={24} />
                </div>
                <h3 className="mb-3">No-Code Builder</h3>
                <p className="text-text-secondary">
                  Drag-and-drop interface with custom branding, multiple question types, and professional templates.
                </p>
              </div>
              
              <div className="card text-center">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Globe className="text-white" size={24} />
                </div>
                <h3 className="mb-3">Easy Embedding</h3>
                <p className="text-text-secondary">
                  Generate embed codes instantly. Add quizzes to any website or landing page with one click.
                </p>
              </div>
              
              <div className="card text-center">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="text-white" size={24} />
                </div>
                <h3 className="mb-3">Lead Qualification</h3>
                <p className="text-text-secondary">
                  Automatically score leads based on quiz responses and segment them for targeted follow-up.
                </p>
              </div>
              
              <div className="card text-center">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart className="text-white" size={24} />
                </div>
                <h3 className="mb-3">Smart Analytics</h3>
                <p className="text-text-secondary">
                  Track completion rates, analyze responses, and optimize your lead generation strategy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20">
          <div className="container">
            <h2 className="text-center mb-12">Simple, Transparent Pricing</h2>
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
              <div className="card text-center">
                <h3 className="mb-4">Basic</h3>
                <div className="text-4xl font-bold text-primary mb-4">$19<span className="text-lg text-text-secondary">/mo</span></div>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Up to 5 quizzes
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Basic analytics
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Email support
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Custom branding
                  </li>
                </ul>
                <Link to="/app" className="btn-outline w-full">
                  Start Free Trial
                </Link>
              </div>
              
              <div className="card text-center border-2 border-primary">
                <div className="bg-primary text-white px-3 py-1 rounded-full text-sm mb-4 inline-block">Most Popular</div>
                <h3 className="mb-4">Pro</h3>
                <div className="text-4xl font-bold text-primary mb-4">$49<span className="text-lg text-text-secondary">/mo</span></div>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Unlimited quizzes
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Advanced analytics
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Priority support
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Lead segmentation
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    API access
                  </li>
                </ul>
                <Link to="/app" className="btn-primary w-full">
                  Start Free Trial
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-text-primary text-white py-12">
        <div className="container text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <span className="text-xl font-bold">QuizFlow</span>
          </div>
          <p className="text-gray-400 mb-4">
            Build engaging quizzes that convert visitors into qualified leads.
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 QuizFlow. Built with ❤️ for marketers and businesses.
          </p>
        </div>
      </footer>
    </div>
  )
}