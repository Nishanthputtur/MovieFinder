def format_omdb_movie(movie):
    """Format OMDb movie data for frontend"""
    # Extract year from Released or use Year field
    year = movie.get('Year', '')
    if isinstance(year, str) and '–' in year:
        year = year.split('–')[0]
    
    # Parse runtime (e.g., "148 min" -> 148)
    runtime_str = movie.get('Runtime', '0 min')
    try:
        runtime = int(runtime_str.split()[0])
    except:
        runtime = None
    
    # Parse genres
    genres_list = movie.get('Genre', '').split(', ')
    genres = [{'id': i, 'name': g.strip()} for i, g in enumerate(genres_list)]
    
    # Add mock OTT providers for demo
    ott_providers = {}
    title = movie.get('Title', '')
    if 'Netflix' in title or 'netflix' in title.lower():
        ott_providers = {'flatrate': [{'provider_name': 'Netflix'}]}
    elif 'Prime' in title or 'amazon' in title.lower():
        ott_providers = {'flatrate': [{'provider_name': 'Amazon Prime Video'}]}
    elif 'Disney' in title:
        ott_providers = {'flatrate': [{'provider_name': 'Disney+'}]}
    
    return {
        'id': movie.get('imdbID'),
        'title': movie.get('Title'),
        'poster_path': movie.get('Poster'),
        'backdrop_path': movie.get('Poster'),  # OMDb doesn't have backdrop
        'overview': movie.get('Plot', 'No description available'),
        'release_date': movie.get('Released', movie.get('Year', '')),
        'runtime': runtime,
        'genres': genres,
        'vote_average': float(movie.get('imdbRating', 0)) if movie.get('imdbRating') != 'N/A' else 0,
        'vote_count': 0,  # Not available in OMDb
        'ott_providers': ott_providers,
        'director': movie.get('Director'),
        'actors': movie.get('Actors'),
        'rated': movie.get('Rated')
    }