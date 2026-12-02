from __future__ import annotations

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.routes.api import router

app = FastAPI(title="HealthTrack AI API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
app.include_router(router)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(_: Request, exc: RequestValidationError) -> JSONResponse:
    if any("Please enter at least one symptom" in str(error.get("msg", "")) for error in exc.errors()):
        return JSONResponse(status_code=422, content={"detail": "Please enter at least one symptom"})
    return JSONResponse(status_code=422, content={"detail": "Invalid request"})

