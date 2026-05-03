import pickle
import numpy as np
import os

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'model.pkl')
model = None

def load_model():
    global model
    if model is None and os.path.exists(MODEL_PATH):
        with open(MODEL_PATH, 'rb') as f:
            model = pickle.load(f)

def predict_burnout_from_data(features):
    """
    Features: [Study_Hours, Screen_Time, Sleep_Duration, Sleep_Quality, 
               Stress_Level, Physical_Activity, Caffeine_Intake, Academic_Pressure,
               Gender_Encoded, Device_Before_Sleep_Encoded]
    """
    load_model()
    if model:
        # Reshape for single sample
        X = np.array(features).reshape(1, -1)
        prob = model.predict_proba(X)[0]
        risk_class = model.predict(X)[0]
        
        risk_label = "HIGH" if risk_class == 1 else "LOW"
        confidence = prob[risk_class]
        
        return {
            "risk": risk_label,
            "confidence": float(confidence),
            "raw_class": int(risk_class)
        }
    else:
        # Fallback if model not trained
        return {"risk": "UNKNOWN", "confidence": 0.0}
