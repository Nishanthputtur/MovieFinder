import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'
import MovieCard from '../components/MovieCard'
import Loader from '../components/Loader'
import RecommendationList from '../components/RecommendationList'

const Results = () => {
  const [searchParams] = useSearchParams()
  const mode = searchParams.get('mode')
  const genre = searchParams.get('genre')
  const date = searchParams.get('date')

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true)
      setError(null)
      try {
        let endpoint = ''
        if (mode === 'theatre') {
          endpoint = `/movies/theatre?genre=${genre || ''}&date=${date || ''}`
        } else {
          endpoint = `/movies/ott?genre=${genre || ''}`
        }
        const res = await axios.get(`${import.meta.env.VITE_API_URL}${endpoint}`)
        setMovies(res.data)
      } catch (err) {
        console.error(err)
        setError('Failed to load movies. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [mode, genre, date])

  if (loading) return <Loader />
  if (error) return <div className="container mx-auto px-4 py-8 text-center text-red-600">{error}</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {mode === 'theatre' ? '🎭 Now in Theatres' : '🏠 Available on OTT'}
        </h2>
        {genre && <p className="text-gray-600">Genre: {genre}</p>}
      </div>

      {movies.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No movies found. Try different filters.</p>
          <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">Go back</Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} mode={mode} />
            ))}
          </div>
          {/* Recommendations: For simplicity, we'll show recommendations for the first movie */}
          {movies.length > 0 && (
            <RecommendationList recommendations={movies.slice(0, 5)} mode={mode} />
          )}
        </>
      )}
    </div>
  )
}

export default Results