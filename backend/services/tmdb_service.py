import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv('TMDB_API_KEY')
BASE_URL = 'https://api.themoviedb.org/3'

def _tmdb_request(endpoint, params=None):
    url = f"{BASE_URL}{endpoint}"
    params = params or {}
    params['api_key'] = API_KEY
    resp = requests.get(url, params=params)
    if resp.status_code != 200:
        return None
    return resp.json()

def get_now_playing(genre_id=None):
    """Fetch now playing movies, optionally filter by genre."""
    params = {}
    if genre_id:
        params['with_genres'] = genre_id
    data = _tmdb_request('/movie/now_playing', params)
    if not data:
        return []
    results = data.get('results', [])
    # Limit to 20 for performance
    return results[:20]

def discover_movies(genre_id=None):
    """Discover movies by genre."""
    params = {}
    if genre_id:
        params['with_genres'] = genre_id
    data = _tmdb_request('/discover/movie', params)
    if not data:
        return []
    return data.get('results', [])[:20]

def get_movie_details(movie_id):
    """Get full movie details."""
    return _tmdb_request(f'/movie/{movie_id}')

def get_recommendations(movie_id):
    """Get movie recommendations."""
    data = _tmdb_request(f'/movie/{movie_id}/recommendations')
    if not data:
        return []
    return data.get('results', [])[:5]

def get_watch_providers(movie_id):
    """Get OTT providers for a movie."""
    data = _tmdb_request(f'/movie/{movie_id}/watch/providers')
    if not data:
        return {}
    # Return Indian providers (IN) or fallback to US
    return data.get('results', {}).get('IN', data.get('results', {}).get('US', {}))

def get_genres():
    """Get list of movie genres."""
    data = _tmdb_request('/genre/movie/list')
    if not data:
        return []
    return data.get('genres', [])