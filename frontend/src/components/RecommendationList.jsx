import MovieCard from './MovieCard'

const RecommendationList = ({ recommendations, mode }) => {
  if (!recommendations || recommendations.length === 0) return null

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Recommended for You</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {recommendations.map(movie => (
          <MovieCard key={movie.id} movie={movie} mode={mode} />
        ))}
      </div>
    </div>
  )
}

export default RecommendationList