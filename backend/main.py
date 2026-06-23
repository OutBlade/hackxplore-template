from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from backend.routes.health import router as health_router
from backend.routes.predict import router as predict_router
from backend.routes.analyze import router as analyze_router

load_dotenv()

app = FastAPI(title="HackXplore API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(predict_router, prefix="/predict")
app.include_router(analyze_router, prefix="/analyze")
