"""
wave_energy_regressor.py
Post-dissertation Python automation of the Telscombe Cliffs (2016/17)
cumulative excess wave energy proxy and lagged regression workflow.
Uses deterministic pandas/numpy/scipy processing (no AI/ArcPy required).
"""

import time
from pathlib import Path
import numpy as np
import pandas as pd
from scipy import stats

# Constants from BSc dissertation Section 3.5 (p. 19) & Appendix B (p. 42)
RHO_SEAWATER = 1020.0            # kg/m3 (value used in dissertation Table 1/2)
GRAVITY = 9.81                   # m/s2
CD_TO_ODN_OFFSET = 3.52          # Newhaven correction: ODN = CD - 3.52 m
CRITICAL_THRESHOLD_ODN = 3.2     # m ODN (MHWS approx. 3.18 m ODN)
CRITICAL_ENERGY_J_M2 = (
    0.125 * RHO_SEAWATER * GRAVITY * (CRITICAL_THRESHOLD_ODN ** 2)
)  # 12,807.936 J/m2

# Exact 8 UAV survey intervals from Dissertation Table 3 (p. 43)
# End timestamps are exclusive (start of next day) to avoid missing seconds.
SURVEY_INTERVALS = [
    ("Sept-Oct", "2016-09-07", "2016-10-11"),
    ("Oct-Nov",  "2016-10-11", "2016-11-12"),
    ("Nov-Dec",  "2016-11-12", "2016-12-07"),
    ("Dec-Jan",  "2016-12-07", "2017-01-19"),
    ("Jan-Feb",  "2017-01-19", "2017-02-18"),
    ("Feb-Mar",  "2017-02-18", "2017-03-08"),
    ("Mar-Apr",  "2017-03-08", "2017-04-15"),
    ("Apr-May",  "2017-04-15", "2017-05-18"),
]

# Verified monthly erosion volumes (m3) from EnergyRanges6 (Period 1 is None
# because Sept-Oct erosion is not used in 1- or 2-period lag regressions).
VERIFIED_EROSION_M3 = np.array([
    np.nan, 19.31, 20.33, 42.64, 28.28, 23.93, 59.37, 16.67
])

VERIFIED_ENERGY_MJ_M2 = np.array([
    0.74861543, 0.89764698, 2.55167949, 1.84381277,
    1.08504312, 2.07077158, 0.94427448, 0.49886538,
])


def load_and_align(wave_csv: str, tide_csv: str) -> tuple[pd.DataFrame, int, int]:
    """Load 30-min wave buoy & 15-min tide gauge CSVs and align timestamps."""
    waves = pd.read_csv(wave_csv)
    tide = pd.read_csv(tide_csv)

    # Rename your CSV headers here if they differ from these defaults
    waves["Timestamp"] = pd.to_datetime(waves["Timestamp"], dayfirst=True)
    tide["Timestamp"] = pd.to_datetime(tide["Timestamp"], dayfirst=True)

    waves = waves.dropna(subset=["Timestamp", "Hs_m"]).sort_values("Timestamp")
    tide = tide.dropna(subset=["Timestamp", "SeaLevel_CD_m"]).sort_values("Timestamp")

    aligned = pd.merge_asof(
        waves,
        tide[["Timestamp", "SeaLevel_CD_m"]],
        on="Timestamp",
        direction="nearest",
        tolerance=pd.Timedelta("15min"),
    ).dropna(subset=["SeaLevel_CD_m"])

    return aligned, len(waves), len(tide)


def calculate_excess_energy(df: pd.DataFrame) -> pd.DataFrame:
    """Convert CD to ODN, filter > 3.2 m ODN, and compute excess proxy (MJ/m2)."""
    out = df.copy()
    out["sl_odn_m"] = out["SeaLevel_CD_m"] - CD_TO_ODN_OFFSET
    out["total_wl_odn_m"] = out["sl_odn_m"] + out["Hs_m"]
    out["exceeds_threshold"] = out["total_wl_odn_m"] > CRITICAL_THRESHOLD_ODN

    # Summed energy-density proxy (matches Excel Table 1/2: no dt multiplication)
    out["total_energy_j_m2"] = (
        0.125 * RHO_SEAWATER * GRAVITY * (out["total_wl_odn_m"] ** 2)
    )
    out["excess_energy_mj_m2"] = np.where(
        out["exceeds_threshold"],
        (out["total_energy_j_m2"] - CRITICAL_ENERGY_J_M2) / 1e6,
        0.0,
    )
    return out


def aggregate_intervals(df: pd.DataFrame) -> pd.DataFrame:
    """Sum excess wave energy across each of the 8 UAV survey intervals."""
    rows = []
    for label, start_str, end_str in SURVEY_INTERVALS:
        start = pd.Timestamp(start_str)
        end = pd.Timestamp(end_str)
        mask = (df["Timestamp"] >= start) & (df["Timestamp"] < end)
        subset = df.loc[mask]
        rows.append({
            "interval": label,
            "excess_energy_mj_m2": subset["excess_energy_mj_m2"].sum(),
            "exceedances": int(subset["exceeds_threshold"].sum()),
        })
    return pd.DataFrame(rows)


def run_lag_regression(energy: np.ndarray, erosion: np.ndarray, lag: int = 1) -> dict:
    """Run OLS linear regression and Spearman rank check for a given lag."""
    x = energy if lag == 0 else energy[:-lag]
    y = erosion if lag == 0 else erosion[lag:]
    valid = ~np.isnan(x) & ~np.isnan(y)
    x, y = x[valid], y[valid]

    reg = stats.linregress(x, y)
    rho_s, p_s = stats.spearmanr(x, y)
    y_pred = reg.slope * x + reg.intercept
    mae = float(np.mean(np.abs(y - y_pred)))

    return {
        "n": len(x),
        "slope": reg.slope,
        "intercept": reg.intercept,
        "r": reg.rvalue,
        "r2": reg.rvalue ** 2,
        "p_value": reg.pvalue,
        "mae": mae,
        "spearman_r": rho_s,
        "spearman_p": p_s,
    }


def main(wave_csv: str = "seaford_waves.csv", tide_csv: str = "newhaven_tide.csv") -> None:
    t0 = time.perf_counter()

    if Path(wave_csv).exists() and Path(tide_csv).exists():
        aligned, n_waves, n_tide = load_and_align(wave_csv, tide_csv)
        processed = calculate_excess_energy(aligned)
        summary = aggregate_intervals(processed)
        energy = summary["excess_energy_mj_m2"].to_numpy()
        elapsed = time.perf_counter() - t0
        print(f"Loaded {n_waves:,} wave records & {n_tide:,} tide records.")
        print(f"Unified rows: {len(processed):,} | Exceedances (>3.2 m ODN): {int(processed['exceeds_threshold'].sum()):,}")
        print(f"Alignment & proxy runtime: {elapsed:.3f} s\n")
        print(summary.to_string(index=False))
        print()
    else:
        print("Raw CSV files not found; running verified EnergyRanges6 monthly totals.\n")
        energy = VERIFIED_ENERGY_MJ_M2

    for lag in (1, 2):
        res = run_lag_regression(energy, VERIFIED_EROSION_M3, lag=lag)
        print(f"--- {lag}-Period Lag Regression (n={res['n']}, df={res['n'] - 2}) ---")
        print(f"Formula: Erosion(t+{lag}) = {res['slope']:.2f} * Energy(t) + {res['intercept']:.2f}")
        print(f"Pearson r = {res['r']:.4f} | R2 = {res['r2']*100:.2f}% | p = {res['p_value']:.4f} | MAE = {res['mae']:.2f} m3")
        print(f"Spearman rs = {res['spearman_r']:.3f} | p = {res['spearman_p']:.4f}\n")


if __name__ == "__main__":
    main()
