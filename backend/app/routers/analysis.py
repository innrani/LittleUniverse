from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Planet
from app.services import analysis
from app.services.lightcurve_processing import downsample, to_list
from app.services.storage import load_lightcurve

router = APIRouter(prefix="/objects", tags=["analysis"])


def _load(tic_id: int, sector: int | None):
    try:
        return load_lightcurve(tic_id, sector)
    except FileNotFoundError:
        raise HTTPException(404, "Curva de luz não encontrada")


@router.get("/{tic_id}/folded")
def folded(tic_id: int, sector: int | None = None, db: Session = Depends(get_db)):
    planet = db.query(Planet).filter(Planet.star_tic_id == tic_id).first()
    if not planet or not planet.period_days or planet.epoch_btjd is None:
        raise HTTPException(404, "Sem período e época catalogados para este objeto")
    df = downsample(_load(tic_id, sector), 20000)
    phase, flux, centers, binned = analysis.fold(
        df["time"].to_numpy(), df["flux"].to_numpy(), planet.period_days, planet.epoch_btjd
    )
    return {
        "period_days": planet.period_days,
        "phase": to_list(phase),
        "flux": to_list(flux),
        "binned_phase": to_list(centers),
        "binned_flux": to_list(binned),
    }


@router.get("/{tic_id}/periodogram")
def get_periodogram(tic_id: int, sector: int | None = None):
    df = downsample(_load(tic_id, sector), 20000)
    periods, power = analysis.periodogram(df["time"].to_numpy(), df["flux"].to_numpy())
    return {"period_days": to_list(periods), "power": to_list(power)}
