import { Link } from 'react-router-dom'

const MovieCard = ({ movie, mode }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'

  const getOttBadge = () => {
    if (mode !== 'home') return null
    const providers = movie.ott_providers?.flatrate || movie.ott_providers?.rent || movie.ott_providers?.buy
    if (!providers || providers.length === 0) return null
    const provider = providers[0]
    return (
      <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-2">
        {provider.provider_name}
      </span>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/movie/${movie.id}`}>
        <img src={posterUrl} alt={movie.title} className="w-full h-64 object-cover" />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 truncate">{movie.title}</h3>
          <p className="text-gray-600 text-sm mt-1">
            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
          </p>
          {movie.runtime && (
            <p className="text-gray-500 text-sm mt-1">{movie.runtime} min</p>
          )}
          <p className="text-gray-700 text-sm mt-2 line-clamp-3">{movie.overview}</p>
          {mode === 'theatre' && (
            <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full mt-2">
              🎭 In Theatres
            </span>
          )}
          {getOttBadge()}
        </div>
      </Link>
    </div>
  )
}

export default MovieCard