from pathlib import Path

import pandas as pd

from app.config import settings


def lightcurve_dir() -> Path:
    path = Path(settings.data_dir) / "lightcurves"
    path.mkdir(parents=True, exist_ok=True)
    return path


def lightcurve_path(tic_id: int, sector: int) -> Path:
    return lightcurve_dir() / f"tic{tic_id}_s{sector}.parquet"


def save_lightcurve(tic_id: int, sector: int, df: pd.DataFrame) -> Path:
    path = lightcurve_path(tic_id, sector)
    df[["time", "flux"]].to_parquet(path, index=False)
    return path


def load_lightcurve(tic_id: int, sector: int | None = None) -> pd.DataFrame:
    """Carrega um setor, ou todos concatenados quando sector é None."""
    if sector is not None:
        return pd.read_parquet(lightcurve_path(tic_id, sector))
    files = sorted(lightcurve_dir().glob(f"tic{tic_id}_s*.parquet"))
    if not files:
        raise FileNotFoundError(f"Sem curvas para TIC {tic_id}")
    return pd.concat([pd.read_parquet(f) for f in files], ignore_index=True).sort_values("time")
