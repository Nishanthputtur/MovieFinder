import { useEffect, useState } from 'react'
import axios from 'axios'

const GenreFilter = ({ selectedGenre, onGenreChange }) => {
  const [genres, setGenres] = useState([])

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/movies/genres`)
        setGenres(res.data)
      } catch (err) {
        console.error('Failed to fetch genres', err)
        // Fallback genres
        setGenres([
          { id: 28, name: 'Action' },
          { id: 35, name: 'Comedy' },
          { id: 18, name: 'Drama' },
          { id: 27, name: 'Horror' },
          { id: 878, name: 'Sci-Fi' },
        ])
      }
    }
    fetchGenres()
  }, [])

  return (
    <div className="mb-6">
      <label className="block text-gray-700 font-bold mb-2">Genre</label>
      <select
        value={selectedGenre || ''}
        onChange={(e) => onGenreChange(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="">All Genres</option>
        {genres.map(genre => (
          <option key={genre.id} value={genre.id}>{genre.name}</option>
        ))}
      </select>
    </div>
  )
}

export default GenreFilter