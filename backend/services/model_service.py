from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Any, Dict

import joblib
import pandas as pd


@dataclass(frozen=True)
class ModelResult:
    prediction: int
    confidence: float


class ModelService:
    def __init__(self, model_path: str):
        self.model_path = self._resolve_model_path(model_path)
        self._model = None

    def _resolve_model_path(self, configured_path: str) -> str:
        if os.path.exists(configured_path):
            return configured_path

        fallback = os.path.join(os.path.dirname(configured_path), "heardiseasemodel.pkl")
        if os.path.exists(fallback):
            return fallback

        raise FileNotFoundError(configured_path)

    @property
    def model(self):
        if self._model is None:
            self._model = joblib.load(self.model_path)
        return self._model

    def predict(self, features: Dict[str, Any]) -> Dict[str, Any]:
        """Prepare feature vector and return prediction and confidence."""
        # The saved pipeline was trained on a DataFrame with specific feature names.
        # If the model exposes `feature_names_in_`, build a one-row dict matching
        # those names (handling one-hot encoded categorical columns). Otherwise
        # fall back to passing the raw features as a DataFrame.
        model = self.model
        feature_names = getattr(model, "feature_names_in_", None)

        if feature_names is None:
            X = pd.DataFrame([features])
        else:
            row = {fn: 0 for fn in feature_names}

            # Continuous / numeric fields
            for k in ["Age", "RestingBP", "Cholesterol", "FastingBS", "MaxHR", "Oldpeak"]:
                if k in features:
                    row[k] = features[k]

            # Sex -> Sex_M
            sex = features.get("Sex")
            row["Sex_M"] = 1 if sex == 1 else 0

            # ChestPainType -> ChestPainType_{TYPE}
            cpt = features.get("ChestPainType")
            col = f"ChestPainType_{cpt}"
            if col in row:
                row[col] = 1

            # RestingECG -> RestingECG_{VAL}
            recg = features.get("RestingECG")
            col = f"RestingECG_{recg}"
            if col in row:
                row[col] = 1

            # ExerciseAngina -> ExerciseAngina_Y
            ang = features.get("ExerciseAngina")
            row["ExerciseAngina_Y"] = 1 if ang == "Y" else 0

            # ST_Slope -> ST_Slope_{VAL}
            slope = features.get("ST_Slope")
            col = f"ST_Slope_{slope}"
            if col in row:
                row[col] = 1

            X = pd.DataFrame([row])

        pred = int(self.model.predict(X)[0])

        confidence = None
        if hasattr(self.model, "predict_proba"):
            proba = self.model.predict_proba(X)[0]
            confidence = float(max(proba))
        elif hasattr(self.model, "decision_function"):
            score = float(self.model.decision_function(X)[0])
            confidence = float(1 / (1 + (2.718281828459045 ** (-score))))
        else:
            confidence = 0.0

        return {
            "prediction": pred,
            "label": "Heart Disease" if pred == 1 else "No Heart Disease",
            "confidence": round(confidence, 4),
        }
