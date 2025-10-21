from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class SensorReading(BaseModel):
    deviceUID: str
    type: str
    value: float
    unit: str
    municipio: str
    timestamp: Optional[datetime] = datetime.utcnow()

class PredictionResult(BaseModel):
    municipio: str
    disease: str
    probability: float
    predicted_date: datetime
    demand_estimate: int
    model_name: str = "AMM-Predictor-v1"

class Alert(BaseModel):
    prediction_id: str
    message: str
    priority: str
    status: str = "open"
    createdAt: Optional[datetime] = datetime.utcnow()
