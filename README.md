# CineScope Lite

A full-stack movie discovery platform that helps users find movies in theatres or on OTT platforms based on genre, date, and availability, with intelligent recommendations.

## Features

- **Theatre Mode**: Find movies currently playing in theatres, filter by genre and date.
- **Home Mode**: Discover movies available on OTT platforms (Netflix, Prime Video, etc.) with provider details.
- **Movie Details**: View full details, including trailer, cast, runtime, and OTT availability.
- **Recommendations**: Get similar movie suggestions based on the selected movie.
- **Responsive Design**: Works on mobile, tablet, and desktop.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router
- **Backend**: Flask, Flask-CORS
- **API**: TMDb (The Movie Database)

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- TMDb API key (free)

### Backend Setup
1. Navigate to the `backend` folder.
2. Create a virtual environment: `python -m venv venv`
3. Activate it:
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Create a `.env` file from `.env.example` and add your TMDB API key.
6. Run the server: `python app.py`

### Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies: `npm install`
3. Create a `.env` file from `.env.example` (if backend runs on a different port, update `VITE_API_URL`).
4. Start the development server: `npm run dev`

The app will be available at `http://localhost:3000`.

## Folder Structure
