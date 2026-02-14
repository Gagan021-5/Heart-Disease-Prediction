from __future__ import annotations

from typing import Any, Dict


class ValidationError(Exception):
    pass


_ALLOWED_CHEST_PAIN = {"ATA", "NAP", "ASY", "TA"}
_ALLOWED_RESTING_ECG = {"Normal", "ST", "LVH"}
_ALLOWED_EXERCISE_ANGINA = {"Y", "N"}
_ALLOWED_ST_SLOPE = {"Up", "Flat", "Down"}


def _require(payload: Dict[str, Any], key: str) -> Any:
    if key not in payload:
        raise ValidationError(f"Missing required field: {key}")
    return payload[key]


def _to_int(value: Any, key: str) -> int:
    try:
        if isinstance(value, bool):
            raise ValueError()
        return int(value)
    except Exception:
        raise ValidationError(f"Field {key} must be an integer")


def _to_float(value: Any, key: str) -> float:
    try:
        if isinstance(value, bool):
            raise ValueError()
        return float(value)
    except Exception:
        raise ValidationError(f"Field {key} must be a number")


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    age = _to_int(_require(payload, "Age"), "Age")
    if age < 1 or age > 120:
        raise ValidationError("Age must be between 1 and 120")

    sex = _require(payload, "Sex")
    if sex not in {0, 1, "0", "1"}:
        raise ValidationError("Sex must be 0 (Female) or 1 (Male)")
    sex = _to_int(sex, "Sex")

    cpt = _require(payload, "ChestPainType")
    if cpt not in _ALLOWED_CHEST_PAIN:
        raise ValidationError(f"ChestPainType must be one of: {sorted(_ALLOWED_CHEST_PAIN)}")

    resting_bp = _to_int(_require(payload, "RestingBP"), "RestingBP")
    if resting_bp < 0 or resting_bp > 300:
        raise ValidationError("RestingBP must be between 0 and 300")

    chol = _to_int(_require(payload, "Cholesterol"), "Cholesterol")
    if chol < 0 or chol > 1000:
        raise ValidationError("Cholesterol must be between 0 and 1000")

    fbs = _require(payload, "FastingBS")
    if fbs not in {0, 1, "0", "1"}:
        raise ValidationError("FastingBS must be 0 or 1")
    fbs = _to_int(fbs, "FastingBS")

    recg = _require(payload, "RestingECG")
    if recg not in _ALLOWED_RESTING_ECG:
        raise ValidationError(f"RestingECG must be one of: {sorted(_ALLOWED_RESTING_ECG)}")

    max_hr = _to_int(_require(payload, "MaxHR"), "MaxHR")
    if max_hr < 0 or max_hr > 300:
        raise ValidationError("MaxHR must be between 0 and 300")

    angina = _require(payload, "ExerciseAngina")
    if angina not in _ALLOWED_EXERCISE_ANGINA:
        raise ValidationError(
            f"ExerciseAngina must be one of: {sorted(_ALLOWED_EXERCISE_ANGINA)}"
        )

    oldpeak = _to_float(_require(payload, "Oldpeak"), "Oldpeak")
    if oldpeak < -10 or oldpeak > 10:
        raise ValidationError("Oldpeak must be between -10 and 10")

    slope = _require(payload, "ST_Slope")
    if slope not in _ALLOWED_ST_SLOPE:
        raise ValidationError(f"ST_Slope must be one of: {sorted(_ALLOWED_ST_SLOPE)}")

    return {
        "Age": age,
        "Sex": sex,
        "ChestPainType": cpt,
        "RestingBP": resting_bp,
        "Cholesterol": chol,
        "FastingBS": fbs,
        "RestingECG": recg,
        "MaxHR": max_hr,
        "ExerciseAngina": angina,
        "Oldpeak": oldpeak,
        "ST_Slope": slope,
    }
