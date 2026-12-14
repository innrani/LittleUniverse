import numpy as np
import pandas as pd


def clean_lightkurve(lc) -> pd.DataFrame:
    """Recebe um objeto lightkurve.LightCurve e devolve DataFrame (time, flux) normalizado."""
    lc = lc.remove_nans().remove_outliers(sigma_upper=5, sigma_lower=20).normalize()
    return pd.DataFrame({"time": np.asarray(lc.time.value), "flux": np.asarray(lc.flux.value, dtype=float)})


def downsample(df: pd.DataFrame, max_points: int) -> pd.DataFrame:
    if len(df) <= max_points:
        return df
    step = int(np.ceil(len(df) / max_points))
    return df.iloc[::step]


def to_list(values) -> list[float | None]:
    """Converte para lista JSON segura (NaN vira None)."""
    arr = np.asarray(values, dtype=float)
    return [None if not np.isfinite(v) else float(v) for v in arr]
