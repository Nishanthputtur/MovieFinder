import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ModeToggle from '../components/ModeToggle'
import GenreFilter from '../components/GenreFilter'

const Home = () => {
  const [mode, setMode] = useState('theatre')
  const [genre, setGenre] = useState('')
  const [date, setDate] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (genre) params.append('genre', genre)
    if (mode === 'theatre' && date) params.append('date', date)
    navigate(`/results?mode=${mode}&${params.toString()}`)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        What do you want to watch?
      </h1>
      <ModeToggle mode={mode} onModeChange={setMode} />
      <GenreFilter selectedGenre={genre} onGenreChange={setGenre} />
      {mode === 'theatre' && (
        <div className="mb-6">
          <label className="block text-gray-700 font-bold mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      )}
      <button
        onClick={handleSearch}
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors font-semibold"
      >
        Search
      </button>
    </div>
  )
}

export default Home