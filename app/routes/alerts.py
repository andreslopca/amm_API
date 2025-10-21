from fastapi import APIRouter
from app.database import db

router = APIRouter()

@router.get("/")
def list_alerts():
    alerts = list(db.alerts.find({}, {"_id": 0}))
    return {"alerts": alerts}

@router.post("/{alert_id}/resolve")
def resolve_alert(alert_id: str):
    db.alerts.update_one({"prediction_id": alert_id}, {"$set": {"status": "resolved"}})
    return {"message": "Alerta resuelta"}
