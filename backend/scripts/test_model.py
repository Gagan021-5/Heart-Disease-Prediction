import os
import sys
import traceback

# Ensure backend root is on sys.path so imports like 'services.*' work
root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if root_dir not in sys.path:
    sys.path.insert(0, root_dir)

from services.model_service import ModelService

sample = {
    "Age": 63,
    "Sex": 1,
    "ChestPainType": "ATA",
    "RestingBP": 175,
    "Cholesterol": 233,
    "FastingBS": 1,
    "RestingECG": "Normal",
    "MaxHR": 150,
    "ExerciseAngina": "N",
    "Oldpeak": 2.3,
    "ST_Slope": "Up",
}

try:
    here = os.path.dirname(__file__)
    configured = os.path.join(here, "..", "models", "heart_model.pkl")
    svc = ModelService(model_path=configured)
    print("Loaded model type:", type(svc.model))
    model = svc.model
    # Try to surface feature names the model expects
    print("model has attribute feature_names_in_:", hasattr(model, "feature_names_in_"))
    try:
        print("feature_names_in_:", getattr(model, "feature_names_in_", None))
    except Exception:
        pass

    # If pipeline, print named steps
    if hasattr(model, "named_steps"):
        print("Pipeline steps:", list(model.named_steps.keys()))
        for name, step in model.named_steps.items():
            print(f"Step: {name}, type: {type(step)}")
            if hasattr(step, "get_feature_names_out"):
                try:
                    print(f"feature names out from {name}:", step.get_feature_names_out())
                except Exception:
                    pass

    res = svc.predict(sample)
    print("Prediction result:\n", res)
except Exception:
    traceback.print_exc()
