"""BTJD = BJD - 2457000 (Barycentric TESS Julian Date)."""
from astropy.time import Time

BTJD_OFFSET = 2457000.0


def bjd_to_btjd(bjd: float) -> float:
    return bjd - BTJD_OFFSET


def btjd_to_bjd(btjd: float) -> float:
    return btjd + BTJD_OFFSET


def btjd_to_iso(btjd: float) -> str:
    """Converte BTJD para data legível em UTC (para o modo Bebê)."""
    return Time(btjd_to_bjd(btjd), format="jd", scale="tdb").utc.isot
