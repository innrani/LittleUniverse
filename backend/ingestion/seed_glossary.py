"""Carrega glossary.yaml no banco. Uso: python -m ingestion.seed_glossary"""
from pathlib import Path

import yaml

from app.db import Base, SessionLocal, engine
from app.models import GlossaryTerm, LessonStep

SOURCE = Path(__file__).parent / "glossary.yaml"


def main() -> None:
    Base.metadata.create_all(engine)
    items = yaml.safe_load(SOURCE.read_text(encoding="utf-8"))["terms"]
    active_slugs = {item["slug"] for item in items}
    with SessionLocal() as db:
        db.query(LessonStep).filter(
            LessonStep.term_slug.not_in(active_slugs)
        ).delete(synchronize_session=False)
        db.query(GlossaryTerm).filter(
            GlossaryTerm.slug.not_in(active_slugs)
        ).delete(synchronize_session=False)
        for item in items:
            db.query(LessonStep).filter(LessonStep.term_slug == item["slug"]).delete()
            term = GlossaryTerm(
                slug=item["slug"],
                term=item["term"],
                text_bebe=item["bebe"].strip(),
                text_aprendiz=item["aprendiz"].strip(),
            )
            db.merge(term)
            db.flush()
            for i, step in enumerate(item.get("passos", []), start=1):
                db.add(LessonStep(term_slug=item["slug"], order=i, content=step.strip()))
        db.commit()
    print(f"{len(items)} termos carregados")


if __name__ == "__main__":
    main()
