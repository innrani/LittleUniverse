from fastapi import APIRouter, HTTPException

from app.services.lightcurve_processing import downsample, to_list
from app.services.storage import load_lightcurve

router = APIRouter(prefix="/objects", tags=["lightcurves"])


@router.get("/{tic_id}/lightcurve")
def get_lightcurve(tic_id: int, sector: int | None = None, max_points: int = 5000):
    try:
        df = load_lightcurve(tic_id, sector)
    except FileNotFoundError:
        raise HTTPException(404, "Curva de luz não encontrada")
    df = downsample(df, max_points)
    return {"tic_id": tic_id, "sector": sector, "time_btjd": to_list(df["time"]), "flux": to_list(df["flux"])}
