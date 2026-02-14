from flask import Blueprint, current_app, request
import os
import sys

# Ensure backend root is on sys.path so package imports like 'services.*' work
root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if root_dir not in sys.path:
    sys.path.insert(0, root_dir)

from services.model_service import ModelService
from services.validation import ValidationError, validate_payload

predict_bp = Blueprint("predict", __name__, url_prefix="/api")


@predict_bp.post("/predict")
def predict():
    try:
        payload = request.get_json(silent=True)
        if payload is None:
            return {
                "error": {
                    "code": "invalid_json",
                    "message": "Request body must be valid JSON",
                }
            }, 400

        features = validate_payload(payload)

        model_path = current_app.config["MODEL_PATH"]
        service = ModelService(model_path=model_path)
        result = service.predict(features)

        return {"data": result}, 200

    except ValidationError as e:
        return {"error": {"code": "validation_error", "message": str(e)}}, 400

    except FileNotFoundError:
        return {
            "error": {
                "code": "model_not_found",
                "message": "Model file not found. Ensure models/heart_model.pkl exists.",
            }
        }, 500

    except Exception:
        return {
            "error": {
                "code": "prediction_failed",
                "message": "Failed to generate prediction",
            }
        }, 500
