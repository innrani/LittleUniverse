import numpy as np

from app.services.analysis import fold


def test_fold_puts_transit_at_zero():
    period, epoch = 3.0, 1.0
    t = np.linspace(0, 30, 6000)
    flux = np.ones_like(t)
    flux[np.abs(((t - epoch + 1.5) % period) - 1.5) < 0.05] = 0.99
    _, _, centers, binned = fold(t, flux, period, epoch, bins=100)
    assert abs(centers[np.nanargmin(binned)]) < 0.02
