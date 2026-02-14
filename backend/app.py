import os
from flask import Flask
from flask_cors import CORS

from routes.predict import predict_bp


def create_app() -> Flask:
    app = Flask(__name__)

    app.config["JSON_SORT_KEYS"] = False
    app.config["MODEL_PATH"] = os.environ.get(
        "HEART_MODEL_PATH",
        os.path.join(os.path.dirname(__file__), "models", "heart_model.pkl"),
    )

    CORS(app, resources={r"/api/*": {"origins": "*"}})

    @app.get("/api/health")
    def health():
        return {"status": "ok"}, 200

    app.register_blueprint(predict_bp)

    @app.errorhandler(404)
    def not_found(_):
        return {"error": {"code": "not_found", "message": "Route not found"}}, 404

    @app.errorhandler(405)
    def method_not_allowed(_):
        return {
            "error": {"code": "method_not_allowed", "message": "Method not allowed"}
        }, 405

    @app.errorhandler(500)
    def internal_server_error(_):
        return {
            "error": {
                "code": "internal_server_error",
                "message": "An unexpected error occurred",
            }
        }, 500

    return app


app = create_app()


if __name__ == "__main__":
    # Enable debug mode to surface stack traces during development
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=True)
