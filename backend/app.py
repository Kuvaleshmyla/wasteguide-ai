from flask import Flask
from flask_cors import CORS

from config import Config
from routes.classify_routes import classify_bp
from routes.history_routes import history_bp
from routes.centers_routes import centers_bp


def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app)

    app.register_blueprint(classify_bp)
    app.register_blueprint(history_bp)
    app.register_blueprint(centers_bp)

    @app.route("/api/health")
    def health():
        return {"status": "ok", "service": "WasteGuide AI backend"}

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=Config.PORT, debug=Config.DEBUG)
