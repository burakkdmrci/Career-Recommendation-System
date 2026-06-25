from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import numpy as np
import joblib

app = FastAPI(title="career-ml-service")

# CORS AYARI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MODEL YÜKLE
saved_data = joblib.load("rf_model.joblib")

model = saved_data["model"]
FEATURES = saved_data["features"]
CLASS_NAMES = saved_data["classes"]

print("FEATURES:", FEATURES)
print("CLASS_NAMES:", CLASS_NAMES)

# REQUEST MODEL
class PredictionRequest(BaseModel):
    openness: float = Field(ge=0, le=1)
    conscientiousness: float = Field(ge=0, le=1)
    extraversion: float = Field(ge=0, le=1)
    agreeableness: float = Field(ge=0, le=1)
    neuroticism: float = Field(ge=0, le=1)
    top_k: int = Field(default=5, ge=1, le=10)

# RESPONSE MODELS
class Recommendation(BaseModel):
    # Java @JsonProperty("alan_adi") ile eşleşiyor
    alan_adi: str
    uyum_skoru: Optional[float] = 0.0
    aciklama: Optional[str] = ""

class PredictionResponse(BaseModel):
    # Java @JsonProperty("onerilen_alanlar") ile eşleşiyor
    onerilen_alanlar: List[Recommendation]
    # Java @JsonProperty("genel_degerlendirme") ile eşleşiyor
    genel_degerlendirme: Optional[str] = ""

# HEALTH CHECK
@app.get("/health")
def health():
    return {"status": "ok"}

# PREDICT ENDPOINT
@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):

    features = np.array([[
        request.openness,
        request.conscientiousness,
        request.extraversion,
        request.agreeableness,
        request.neuroticism
    ]])

    probabilities = model.predict_proba(features)[0]

    top_indices = np.argsort(probabilities)[::-1][:request.top_k]

    predictions = []

    for idx in top_indices:
        alan_adi = CLASS_NAMES[idx]
        predictions.append(
            Recommendation(
                alan_adi=str(alan_adi),
                uyum_skoru=0.0,
                aciklama=""
            )
        )

    return PredictionResponse(
        onerilen_alanlar=predictions,
        genel_degerlendirme=""
    )