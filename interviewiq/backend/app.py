from dotenv import load_dotenv
load_dotenv()

from flask import Flask, request, jsonify
from database import init_db
from routes.generate import generate_bp
from routes.feedback import feedback_bp
from routes.progress import progress_bp
 
app = Flask(__name__)
 
# ── Bulletproof CORS: inject headers on EVERY response ───────────────────────
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"]  = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    return response
 
# Handle preflight OPTIONS requests for all routes
@app.before_request
def handle_options():
    if request.method == "OPTIONS":
        response = jsonify({})
        response.status_code = 200
        return response
 
# Register blueprints
app.register_blueprint(generate_bp)
app.register_blueprint(feedback_bp)
app.register_blueprint(progress_bp)
 
# Initialize database on startup
with app.app_context():
    init_db()
 
if __name__ == "__main__":
    app.run(debug=True, port=8000)
