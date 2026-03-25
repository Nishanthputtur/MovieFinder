import os
import requests
from dotenv import load_dotenv

load_dotenv()

OMDB_API_KEY = os.getenv('OMDB_API_KEY')
OMDB_URL = 'http://www.omdbapi.com/'

def search_movies(query):
    """Search movies by title"""
    response = requests.get(OMDB_URL, params={
        'apikey': OMDB_API_KEY,
        's': query,
        'type': 'movie'
    })
    
    if response.status_code == 200:
        data = response.json()
        if data.get('Response') == 'True':
            return data.get('Search', [])
    return []

def get_movie_by_id(imdb_id):
    """Get full movie details by IMDB ID"""
    response = requests.get(OMDB_URL, params={
        'apikey': OMDB_API_KEY,
        'i': imdb_id,
        'plot': 'full'
    })
    
    if response.status_code == 200:
        return response.json()
    return None

def get_movies_by_genre(genre):
    """Get movies filtered by genre (using popular titles)"""
    # Popular movies by genre (mock since OMDb doesn't have genre search)
    genre_movies = {
        'Action': ['The Dark Knight', 'Inception', 'John Wick', 'Mad Max', 'Gladiator'],
        'Comedy': ['The Hangover', 'Superbad', 'Bridesmaids', 'Anchorman', '21 Jump Street'],
        'Drama': ['The Shawshank Redemption', 'Forrest Gump', 'The Green Mile', 'Fight Club'],
        'Horror': ['The Conjuring', 'Get Out', 'A Quiet Place', 'Hereditary', 'The Shining'],
        'Sci-Fi': ['Interstellar', 'The Matrix', 'Avatar', 'Blade Runner', 'Arrival'],
        'Romance': ['The Notebook', 'Titanic', 'La La Land', 'Crazy Rich Asians'],
        'Thriller': ['Gone Girl', 'Prisoners', 'Se7en', 'The Silence of the Lambs'],
        'Animation': ['Toy Story', 'Spider-Verse', 'Frozen', 'Shrek', 'Finding Nemo']
    }
    
    # Default to Drama if genre not found
    movies_list = genre_movies.get(genre, genre_movies['Drama'])
    
    # Get first 5 movies
    results = []
    for title in movies_list[:5]:
        movie = get_movie_by_title(title)
        if movie and movie.get('Response') == 'True':
            results.append(movie)
    
    return results

def get_movie_by_title(title):
    """Get movie details by exact title"""
    response = requests.get(OMDB_URL, params={
        'apikey': OMDB_API_KEY,
        't': title,
        'plot': 'short'
    })
    
    if response.status_code == 200:
        return response.json()
    return None

def get_now_playing_movies():
    """Simulate now playing movies (OMDb doesn't have this endpoint)"""
    popular_movies = [
        'Dune: Part Two', 'Oppenheimer', 'Barbie', 'Killers of the Flower Moon',
        'Poor Things', 'The Zone of Interest', 'Wonka', 'Aquaman'
    ]
    
    results = []
    for title in popular_movies[:8]:
        movie = get_movie_by_title(title)
        if movie and movie.get('Response') == 'True':
            results.append(movie)
    
    return results