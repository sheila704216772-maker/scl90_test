import { useState } from 'react'
import WelcomePage from './components/WelcomePage'
import QuestionPage from './components/QuestionPage'
import ResultsPage from './components/ResultsPage'
import { TestProvider, useTestContext } from './context/TestContext'
import type { TestResults } from './types'

function App() {
  return (
    <TestProvider>
      <AppContent />
    </TestProvider>
  )
}

function AppContent() {
  const [currentView, setCurrentView] = useState<'welcome' | 'question' | 'results'>('welcome')
  const [results, setResults] = useState<TestResults | null>(null)
  const { resetTest, calculateResults } = useTestContext()

  const handleStartTest = () => {
    setCurrentView('question')
  }

  const handleSubmitTest = () => {
    setResults(calculateResults())
    setCurrentView('results')
  }

  const handleResetTest = () => {
    resetTest()
    setResults(null)
    setCurrentView('welcome')
  }

  return (
    <div className="app">
      {currentView === 'welcome' && <WelcomePage onStart={handleStartTest} />}
      {currentView === 'question' && <QuestionPage onSubmit={handleSubmitTest} />}
      {currentView === 'results' && results && <ResultsPage results={results} onReset={handleResetTest} />}
    </div>
  )
}

export default App
