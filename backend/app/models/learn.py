from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base


class GlossaryTerm(Base):
    __tablename__ = "glossary_term"

    slug: Mapped[str] = mapped_column(String(60), primary_key=True)
    term: Mapped[str] = mapped_column(String(80))
    text_bebe: Mapped[str] = mapped_column(Text)  # tradução direta
    text_aprendiz: Mapped[str] = mapped_column(Text)  # introdução do passo a passo

    steps: Mapped[list["LessonStep"]] = relationship(
        back_populates="term", order_by="LessonStep.order", cascade="all, delete-orphan"
    )


class LessonStep(Base):
    __tablename__ = "lesson_step"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    term_slug: Mapped[str] = mapped_column(ForeignKey("glossary_term.slug"))
    order: Mapped[int] = mapped_column(Integer)
    content: Mapped[str] = mapped_column(Text)

    term: Mapped[GlossaryTerm] = relationship(back_populates="steps")
