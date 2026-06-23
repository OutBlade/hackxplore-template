from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
import numpy as np

from model.vision import analyze_image
from model.timeseries import detect_anomalies

router = APIRouter()


class TimeseriesRequest(BaseModel):
    values: list[float]
    timestamps: list[str] | None = None


@router.post("/image")
async def predict_image(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    contents = await file.read()
    result = analyze_image(contents)
    return result


@router.post("/timeseries")
def predict_timeseries(body: TimeseriesRequest):
    values = np.array(body.values)
    result = detect_anomalies(values, body.timestamps)
    return result
