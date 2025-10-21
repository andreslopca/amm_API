from fastapi import APIRouter
from app.models import SensorReading
from app.database import db

router = APIRouter()

@router.post("/")
def add_sensor_reading(reading: SensorReading):
    db.readings.insert_one(reading.dict())
    return {"message": "Lectura almacenada correctamente"}
