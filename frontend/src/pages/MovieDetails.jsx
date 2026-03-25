import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/Loader'
import RecommendationList from '../components/RecommendationList'

const MovieDetails = () => {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [recommendations, setRecommendations] = useState([])

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true)
      try {
        const [movieRes, recRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/movies/${id}`),
          axios.get(`${import.meta.env.VITE_API_URL}/recommendations/${id}`)
        ])
        setMovie(movieRes.data)
        setRecommendations(recRes.data)
      } catch (err) {
        console.error(err)
        setError('Failed to load movie details.')
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
  }, [id])

  if (loading) return <Loader />
  if (error) return <div className="container mx-auto px-4 py-8 text-center text-red-600">{error}</div>
  if (!movie) return <div className="container mx-auto px-4 py-8 text-center">No movie found.</div>

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : 'https://via.placeholder.com/1280x720?text=No+Image'

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'

  // Extract OTT providers
  const ottProviders = movie.ott_providers || {}
  const flatrate = ottProviders.flatrate || []
  const rent = ottProviders.rent || []
  const buy = ottProviders.buy || []

  return (
    <div>
      {/* Hero with backdrop */}
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${backdropUrl})` }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="absolute bottom-0 left-0 p-8 text-white">
          <h1 className="text-4xl font-bold">{movie.title}</h1>
          <p className="text-lg mt-2">
            {movie.release_date && new Date(movie.release_date).getFullYear()} • {movie.runtime} min
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            {movie.genres && movie.genres.map(g => (
              <span key={g.id} className="bg-gray-700 px-2 py-1 rounded text-sm">{g.name}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <img src={posterUrl} alt={movie.title} className="w-full rounded-lg shadow-lg" />
          </div>
          <div className="md:w-2/3">
            <p className="text-gray-700 text-lg leading-relaxed">{movie.overview}</p>

            <div className="mt-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Where to Watch</h3>
              {flatrate.length > 0 && (
                <div className="mb-4">
                  <p className="font-medium text-green-600">Streaming</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {flatrate.map(p => (
                      <span key={p.provider_id} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">{p.provider_name}</span>
                    ))}
                  </div>
                </div>
              )}
              {rent.length > 0 && (
                <div className="mb-4">
                  <p className="font-medium text-blue-600">Rent</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {rent.map(p => (
                      <span key={p.provider_id} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">{p.provider_name}</span>
                    ))}
                  </div>
                </div>
              )}
              {buy.length > 0 && (
                <div className="mb-4">
                  <p className="font-medium text-purple-600">Buy</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {buy.map(p => (
                      <span key={p.provider_id} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">{p.provider_name}</span>
                    ))}
                  </div>
                </div>
              )}
              {flatrate.length === 0 && rent.length === 0 && buy.length === 0 && (
                <p className="text-gray-500">No streaming information available.</p>
              )}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <RecommendationList recommendations={recommendations} mode={movie.ott_providers ? 'home' : 'theatre'} />
        )}
      </div>
    </div>
  )
}

export default MovieDetails