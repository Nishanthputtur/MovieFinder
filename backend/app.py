from flask import Flask
from flask_cors import CORS
from routes.movies import movies_bp
from routes.recommendations import recommendations_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(movies_bp, url_prefix='/api/movies')
app.register_blueprint(recommendations_bp, url_prefix='/api/recommendations')

@app.route('/api/health')
def health():
    return {"status": "ok", "api": "OMDb"}

if __name__ == '__main__':
    app.run(debug=True, port=5000)