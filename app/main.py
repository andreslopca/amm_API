from fastapi import FastAPI
from app.routes import sensors, predictions, alerts

app = FastAPI(title="AMM Predictive API")

app.include_router(sensors.router, prefix="/api/sensors", tags=["IoT Sensors"])
app.include_router(predictions.router, prefix="/api/predictions", tags=["Predictions"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["Alerts"])
