from flask import Blueprint, request, jsonify
from services.omdb_service import get_movies_by_genre, get_now_playing_movies, get_movie_by_id
from utils.formatter import format_omdb_movie

movies_bp = Blueprint('movies', __name__)

@movies_bp.route('/theatre', methods=['GET'])
def theatre_movies():
    genre = request.args.get('genre')
    date = request.args.get('date')  # Not used with OMDb
    
    # Get now playing movies
    movies = get_now_playing_movies()
    
    # Filter by genre if specified
    if genre:
        genre_names = {
            '28': 'Action', '35': 'Comedy', '18': 'Drama', '27': 'Horror',
            '878': 'Sci-Fi', '10749': 'Romance', '53': 'Thriller', '16': 'Animation'
        }
        genre_name = genre_names.get(genre, 'Drama')
        movies = [m for m in movies if genre_name in m.get('Genre', '')]
    
    return jsonify([format_omdb_movie(m) for m in movies])

@movies_bp.route('/ott', methods=['GET'])
def ott_movies():
    genre = request.args.get('genre')
    
    # Map genre IDs to names
    genre_names = {
        '28': 'Action', '35': 'Comedy', '18': 'Drama', '27': 'Horror',
        '878': 'Sci-Fi', '10749': 'Romance', '53': 'Thriller', '16': 'Animation'
    }
    
    genre_name = genre_names.get(genre, 'Drama') if genre else 'Drama'
    movies = get_movies_by_genre(genre_name)
    
    return jsonify([format_omdb_movie(m) for m in movies])

@movies_bp.route('/<movie_id>', methods=['GET'])
def movie_details(movie_id):
    movie = get_movie_by_id(movie_id)
    if not movie or movie.get('Response') == 'False':
        return jsonify({"error": "Movie not found"}), 404
    
    return jsonify(format_omdb_movie(movie))

@movies_bp.route('/genres', methods=['GET'])
def genres():
    # Return genre list for frontend
    genres = [
        {'id': '28', 'name': 'Action'},
        {'id': '35', 'name': 'Comedy'},
        {'id': '18', 'name': 'Drama'},
        {'id': '27', 'name': 'Horror'},
        {'id': '878', 'name': 'Sci-Fi'},
        {'id': '10749', 'name': 'Romance'},
        {'id': '53', 'name': 'Thriller'},
        {'id': '16', 'name': 'Animation'}
    ]
    return jsonify(genres)