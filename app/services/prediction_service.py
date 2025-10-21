import random
from datetime import datetime
from app.database import db
from app.models import PredictionResult, Alert

def run_prediction(municipio: str, disease: str):
    probability = round(random.uniform(0, 1), 2)
    result = PredictionResult(
        municipio=municipio,
        disease=disease,
        probability=probability,
        predicted_date=datetime.utcnow(),
        demand_estimate=int(probability * 100)
    )
    db.predictions.insert_one(result.dict())

    if probability > 0.7:
        alert = Alert(
            prediction_id=str(result.predicted_date.timestamp()),
            message=f"Alta probabilidad de brote de {disease} en {municipio}",
            priority="alta"
        )
        db.alerts.insert_one(alert.dict())

    return result
