from fastapi import FastAPI
from pydantic import BaseModel
import pickle

app = FastAPI()

# Load model and encoders
with open('../fashion_model.pkl', 'rb') as f:
    model, label_encoder, reverse_encoder = pickle.load(f)

class PredictionInput(BaseModel):
    predicted: str

@app.post("/predict")
def predict_label(input: PredictionInput):
    code = label_encoder.get(input.predicted)
    if code is None:
        return {"error": "Unknown label"}
    corrected_code = model.predict([[code]])[0]
    corrected_label = reverse_encoder[corrected_code]
    return {"corrected": corrected_label}