"""Importa os metadados de todos os planetas confirmados com TIC associado."""

from collections import defaultdict

from app.db import Base, SessionLocal, engine
from app.models import Planet, Star
from app.services.exoplanet_archive import fetch_all_tess_systems


def main() -> None:
    Base.metadata.create_all(engine)
    rows = fetch_all_tess_systems()

    systems = defaultdict(list)
    for row in rows:
        systems[row["tic_id"]].append(row)

    with SessionLocal() as db:
        for index, (tic_id, system_rows) in enumerate(systems.items(), start=1):
            first = system_rows[0]
            star = db.get(Star, tic_id) or Star(tic_id=tic_id)
            star.name = first["host"]
            star.ra = first["ra"]
            star.dec = first["dec"]
            star.magnitude = first["magnitude"]
            star.teff = first["teff"]
            star.radius_sun = first["radius_sun"]
            db.merge(star)
            db.flush()

            db.query(Planet).filter(Planet.star_tic_id == tic_id).delete()
            for row in system_rows:
                db.add(
                    Planet(
                        star_tic_id=tic_id,
                        name=row["planet"],
                        period_days=row["period_days"],
                        epoch_btjd=row["epoch_btjd"],
                        depth_percent=row["depth_percent"],
                        radius_earth=row["radius_earth"],
                    )
                )

            if index % 100 == 0:
                db.commit()
                print(f"[progresso] {index}/{len(systems)} sistemas")

        db.commit()

    print(f"[ok] {len(rows)} planetas de {len(systems)} sistemas")


if __name__ == "__main__":
    main()
