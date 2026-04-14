import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import Game from './pages/game'
import Leaderboard from './pages/table'
import Result from './pages/result'
import NameEntry from './pages/nameEntry'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
        <Route path="/table" element={<Leaderboard />} />
        <Route path="/name-entry" element={<NameEntry />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  )
}


export default App
