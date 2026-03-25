from services.tmdb_service import get_watch_providers

def enrich_with_ott(movie):
    """Add OTT providers to movie dict."""
    providers = get_watch_providers(movie['id'])
    movie['ott_providers'] = providers
    return movie