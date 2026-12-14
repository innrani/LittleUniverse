import numpy as np
from astropy.timeseries import BoxLeastSquares


def fold(time: np.ndarray, flux: np.ndarray, period: float, epoch: float, bins: int = 200):
    """Dobra a curva pelo período. Fase em [-0.5, 0.5), com o trânsito em 0."""
    phase = ((time - epoch + 0.5 * period) % period) / period - 0.5
    order = np.argsort(phase)
    phase, flux = phase[order], flux[order]
    edges = np.linspace(-0.5, 0.5, bins + 1)
    idx = np.clip(np.digitize(phase, edges) - 1, 0, bins - 1)
    centers = (edges[:-1] + edges[1:]) / 2
    binned = np.array([np.nanmedian(flux[idx == i]) if np.any(idx == i) else np.nan for i in range(bins)])
    return phase, flux, centers, binned


def periodogram(time: np.ndarray, flux: np.ndarray, min_period: float = 0.5, max_period: float | None = None, n: int = 3000):
    """Periodograma BLS introdutório. Serve para exploração, não para detecção."""
    span = float(time.max() - time.min())
    max_period = max_period or min(span / 2, 20.0)
    periods = np.linspace(min_period, max_period, n)
    durations = np.array([0.04, 0.08, 0.12, 0.2])
    result = BoxLeastSquares(time, flux).power(periods, durations)
    return periods, result.power
