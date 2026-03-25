from flask import Blueprint, jsonify
from services.omdb_service import search_movies
from utils.formatter import format_omdb_movie

recommendations_bp = Blueprint('recommendations', __name__)

@recommendations_bp.route('/<movie_id>', methods=['GET'])
def recommendations(movie_id):
    # Simple recommendation: search for similar genre movies
    # For demo, return some popular movies
    popular_titles = [
        'Inception', 'The Dark Knight', 'Interstellar', 'The Matrix', 
        'Pulp Fiction', 'Fight Club', 'Goodfellas', 'The Shawshank Redemption'
    ]
    
    results = []
    for title in popular_titles[:5]:
        from services.omdb_service import get_movie_by_title
        movie = get_movie_by_title(title)
        if movie and movie.get('Response') == 'True' and movie.get('imdbID') != movie_id:
            results.append(format_omdb_movie(movie))
    
    return jsonify(results)