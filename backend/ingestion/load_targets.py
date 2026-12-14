"""Popula o banco e os parquet de curvas de luz a partir da lista curada.

Uso: python -m ingestion.load_targets
"""
from pathlib import Path

import yaml

from app.db import Base, SessionLocal, engine
from app.models import Observation, Planet, Star
from app.services import exoplanet_archive, mast_client, storage
from app.services.lightcurve_processing import clean_lightkurve

TARGETS = Path(__file__).parent / "curated_targets.yaml"


def ingest_host(db, host: str) -> None:
    rows = exoplanet_archive.fetch_system(host)
    if not rows:
        print(f"[aviso] {host}: nada no NASA Exoplanet Archive")
        return

    first = rows[0]
    tic_id = first["tic_id"]
    star = db.get(Star, tic_id) or Star(tic_id=tic_id, name=host)
    star.ra, star.dec = first["ra"], first["dec"]
    star.magnitude, star.teff, star.radius_sun = first["magnitude"], first["teff"], first["radius_sun"]
    db.merge(star)
    db.flush()

    db.query(Planet).filter(Planet.star_tic_id == tic_id).delete()
    for r in rows:
        db.add(
            Planet(
                star_tic_id=tic_id,
                name=r["planet"],
                period_days=r["period_days"],
                epoch_btjd=r["epoch_btjd"],
                depth_percent=r["depth_percent"],
                radius_earth=r["radius_earth"],
            )
        )

    db.query(Observation).filter(Observation.star_tic_id == tic_id).delete()
    for sector, lc in mast_client.download_sector_lightcurves(tic_id):
        path = storage.save_lightcurve(tic_id, sector, clean_lightkurve(lc))
        db.add(Observation(star_tic_id=tic_id, sector=sector, exptime_s=120, file_path=str(path)))
    db.commit()
    print(f"[ok] {host} (TIC {tic_id})")


def main() -> None:
    Base.metadata.create_all(engine)
    hosts = [t["host"] for t in yaml.safe_load(TARGETS.read_text(encoding="utf-8"))["targets"]]
    with SessionLocal() as db:
        for host in hosts:
            try:
                ingest_host(db, host)
            except Exception as exc:  # um objeto com problema não derruba os outros
                db.rollback()
                print(f"[erro] {host}: {exc}")


if __name__ == "__main__":
    main()
