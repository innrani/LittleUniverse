from sqlalchemy import Float, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base


class Star(Base):
    __tablename__ = "star"

    tic_id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(80), index=True)
    ra: Mapped[float | None] = mapped_column(Float)
    dec: Mapped[float | None] = mapped_column(Float)
    magnitude: Mapped[float | None] = mapped_column(Float)
    teff: Mapped[float | None] = mapped_column(Float)  # temperatura efetiva (K)
    radius_sun: Mapped[float | None] = mapped_column(Float)

    planets: Mapped[list["Planet"]] = relationship(back_populates="star", cascade="all, delete-orphan")
    observations: Mapped[list["Observation"]] = relationship(back_populates="star", cascade="all, delete-orphan")


class Planet(Base):
    __tablename__ = "planet"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    star_tic_id: Mapped[int] = mapped_column(ForeignKey("star.tic_id"))
    name: Mapped[str] = mapped_column(String(80))
    period_days: Mapped[float | None] = mapped_column(Float)
    epoch_btjd: Mapped[float | None] = mapped_column(Float)  # meio de um trânsito, em BTJD
    depth_percent: Mapped[float | None] = mapped_column(Float)
    radius_earth: Mapped[float | None] = mapped_column(Float)
    status: Mapped[str] = mapped_column(String(20), default="confirmado")

    star: Mapped[Star] = relationship(back_populates="planets")


class Observation(Base):
    __tablename__ = "observation"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    star_tic_id: Mapped[int] = mapped_column(ForeignKey("star.tic_id"))
    sector: Mapped[int] = mapped_column(Integer)
    exptime_s: Mapped[int | None] = mapped_column(Integer)
    file_path: Mapped[str] = mapped_column(String(255))  # parquet com colunas time, flux

    star: Mapped[Star] = relationship(back_populates="observations")
