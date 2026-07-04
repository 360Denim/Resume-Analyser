from fastapi import FastAPI
from backend.api.analysis import router

app = FastAPI(
    title="Resume Analyzer"
)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "status": "running"
    }

app.include_router(router)