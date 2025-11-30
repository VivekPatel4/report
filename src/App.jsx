import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Reports from './components/Reports'
import CreateReport from './components/CreateReport'
import ReportView from './components/ReportView'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Reports />} />
          <Route path="/create-report" element={<CreateReport />} />
          <Route path="/report-view" element={<ReportView />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
