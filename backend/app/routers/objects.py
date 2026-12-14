from fastapi import APIRouter, Depends, HTTPException, Query
import httpx
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Star
from app.schemas import NasaImageOut, StarDetail, StarSummary
from app.services.nasa_images import search_nasa_images

router = APIRouter(prefix="/objects", tags=["objects"])


@router.get("", response_model=list[StarSummary])
def search_objects(q: str = Query("", description="Nome ou TIC ID"), limit: int = 20, db: Session = Depends(get_db)):
    stmt = select(Star).order_by(Star.name).limit(limit)
    q = q.strip()
    if q.isdigit():
        stmt = stmt.where(Star.tic_id == int(q))
    elif q:
        stmt = stmt.where(Star.name.ilike(f"%{q}%"))
    return db.scalars(stmt).all()


@router.get("/{tic_id}", response_model=StarDetail)
def get_object(tic_id: int, db: Session = Depends(get_db)):
    star = db.get(Star, tic_id)
    if not star:
        raise HTTPException(404, "Objeto não encontrado")
    return star


@router.get("/{tic_id}/images", response_model=list[NasaImageOut])
def get_object_images(tic_id: int, db: Session = Depends(get_db)):
    star = db.get(Star, tic_id)
    if not star:
        raise HTTPException(404, "Objeto não encontrado")

    search_names = tuple(dict.fromkeys([star.name, *(planet.name for planet in star.planets)]))
    try:
        return search_nasa_images(search_names)
    except (httpx.HTTPError, ValueError) as exc:
        raise HTTPException(502, "Não foi possível consultar as imagens da NASA") from exc
