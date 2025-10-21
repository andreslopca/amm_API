from fastapi import APIRouter
from app.services.prediction_service import run_prediction

router = APIRouter()

@router.post("/run")
def execute_prediction(municipio: str, disease: str):
    result = run_prediction(municipio, disease)
    return {"success": True, "prediction": result}
