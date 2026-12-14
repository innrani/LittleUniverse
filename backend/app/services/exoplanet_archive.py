try:
    from astroquery.ipac.nasa_exoplanet_archive import NasaExoplanetArchive
except ImportError:
    from astroquery.ipac.nexsci.nasa_exoplanet_archive import NasaExoplanetArchive

from app.services.btjd import bjd_to_btjd


def fetch_system(hostname: str):
    """Consulta a tabela pscomppars pelo nome da estrela hospedeira.

    Retorna lista de dicts, um por planeta confirmado.
    """
    table = NasaExoplanetArchive.query_criteria(
        table="pscomppars",
        select="pl_name,hostname,tic_id,ra,dec,sy_tmag,st_teff,st_rad,pl_orbper,pl_tranmid,pl_trandep,pl_rade",
        where=f"hostname = '{hostname}'",
    )
    rows = []
    for r in table:
        def val(key):
            v = r[key]
            return None if getattr(v, "mask", False) else float(getattr(v, "value", v))

        tranmid = val("pl_tranmid")
        rows.append(
            {
                "tic_id": int(str(r["tic_id"]).replace("TIC", "").strip()),
                "planet": str(r["pl_name"]),
                "host": str(r["hostname"]),
                "ra": val("ra"),
                "dec": val("dec"),
                "magnitude": val("sy_tmag"),
                "teff": val("st_teff"),
                "radius_sun": val("st_rad"),
                "period_days": val("pl_orbper"),
                "epoch_btjd": bjd_to_btjd(tranmid) if tranmid else None,
                "depth_percent": val("pl_trandep"),
                "radius_earth": val("pl_rade"),
            }
        )
    return rows


def fetch_all_tess_systems():
    """Consulta todos os planetas confirmados que possuem TIC associado."""
    table = NasaExoplanetArchive.query_criteria(
        table="pscomppars",
        select="pl_name,hostname,tic_id,ra,dec,sy_tmag,st_teff,st_rad,pl_orbper,pl_tranmid,pl_trandep,pl_rade",
        where="tic_id is not null",
    )
    rows = []
    for r in table:
        def val(key):
            v = r[key]
            return None if getattr(v, "mask", False) else float(getattr(v, "value", v))

        tic_value = str(r["tic_id"]).replace("TIC", "").strip()
        if not tic_value or tic_value.lower() in {"nan", "none"}:
            continue

        tranmid = val("pl_tranmid")
        rows.append(
            {
                "tic_id": int(float(tic_value)),
                "planet": str(r["pl_name"]),
                "host": str(r["hostname"]),
                "ra": val("ra"),
                "dec": val("dec"),
                "magnitude": val("sy_tmag"),
                "teff": val("st_teff"),
                "radius_sun": val("st_rad"),
                "period_days": val("pl_orbper"),
                "epoch_btjd": bjd_to_btjd(tranmid) if tranmid else None,
                "depth_percent": val("pl_trandep"),
                "radius_earth": val("pl_rade"),
            }
        )
    return rows
