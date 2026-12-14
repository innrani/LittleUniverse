from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import models  # noqa: F401  (registra as tabelas)
from app.config import settings
from app.db import Base, engine
from app.routers import analysis, learn, lightcurves, objects


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(engine)  # trocar por Alembic quando o modelo estabilizar
    yield


app = FastAPI(title="Little Universe API", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_methods=["*"], allow_headers=["*"])

for r in (objects.router, lightcurves.router, analysis.router, learn.router):
    app.include_router(r, prefix="/api")


@app.get("/api/health")
def health():
    return {"status": "ok"}
