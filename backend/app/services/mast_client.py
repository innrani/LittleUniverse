import lightkurve as lk


def download_sector_lightcurves(tic_id: int):
    """Baixa curvas SPOC de 2 minutos para um TIC. Retorna lista de (setor, LightCurve)."""
    search = lk.search_lightcurve(f"TIC {tic_id}", mission="TESS", author="SPOC", exptime=120)
    collection = search.download_all(flux_column="pdcsap_flux")
    if collection is None:
        return []
    return [(int(lc.meta["SECTOR"]), lc) for lc in collection]
