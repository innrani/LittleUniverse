from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import GlossaryTerm
from app.schemas import GlossaryDetail, GlossaryOut

router = APIRouter(prefix="/glossary", tags=["learn"])


@router.get("", response_model=list[GlossaryOut])
def list_terms(db: Session = Depends(get_db)):
    return db.scalars(select(GlossaryTerm).order_by(GlossaryTerm.term)).all()


@router.get("/{slug}", response_model=GlossaryDetail)
def get_term(slug: str, db: Session = Depends(get_db)):
    term = db.get(GlossaryTerm, slug)
    if not term:
        raise HTTPException(404, "Termo não encontrado")
    return term
