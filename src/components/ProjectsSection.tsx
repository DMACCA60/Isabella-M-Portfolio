import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Layers, Info, Play, RefreshCw, Sliders, Check, MapPin, ShieldAlert, Award, Map as MapIcon, 
  Compass, Terminal, Eye, FileText, ChevronRight, Wind, AlertTriangle, Activity,
  Maximize2, X, Database, Cpu, Table, Plus, TrendingUp, Shield, ExternalLink, Download, Headphones
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';

const getProjectCategoryIcon = (projectId: string) => {
  switch (projectId) {
    case 'commercial-app':
      return ShieldAlert;
    case 'technical-app':
      return Activity;
    case 'wave-energy-app':
      return TrendingUp;
    case 'energy-analytics':
      return Cpu;
    default:
      return Layers;
  }
};

const PROJECT_CATEGORIES: Record<string, string[]> = {
  "commercial-app": ["Spatial Analysis", "Environmental"],
  "technical-app": ["Remote Sensing", "Environmental"],
  "wave-energy-app": ["Spatial Analysis", "Remote Sensing"],
  "energy-analytics": ["Spatial Analysis", "Environmental"]
};

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<string>("commercial-app");
  const [zoomedProject, setZoomedProject] = useState<string | null>(null);
  const [isGifModalOpen, setIsGifModalOpen] = useState<boolean>(false);
  const [isPodcastModalOpen, setIsPodcastModalOpen] = useState<boolean>(false);
  const [hasPlayedMainGif, setHasPlayedMainGif] = useState<boolean>(false);
  const [gifModalRunId, setGifModalRunId] = useState<number>(0);
  const mainGifButtonRef = useRef<HTMLButtonElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    if (hasPlayedMainGif) return;
    const node = mainGifButtonRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setHasPlayedMainGif(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasPlayedMainGif(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasPlayedMainGif]);

  useEffect(() => {
    if (!isGifModalOpen && !isPodcastModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsGifModalOpen(false);
        setIsPodcastModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGifModalOpen, isPodcastModalOpen]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(p => selectedCategory === "All" || PROJECT_CATEGORIES[p.id]?.includes(selectedCategory));
  }, [selectedCategory]);

  // ==================== PROJECT 1: COMMERCIAL DUE DILIGENCE STATE ====================
  const [showLandfill, setShowLandfill] = useState<boolean>(true);
  const [showSSSI, setShowSSSI] = useState<boolean>(true);
  const [floodZoneLevel, setFloodZoneLevel] = useState<"none" | "zone2" | "zone3">("zone3");
  const [selectedParcel, setSelectedParcel] = useState<"parcel-a" | "parcel-b" | "parcel-c">("parcel-a");

  const parcelsData = {
    "parcel-a": {
      id: "parcel-a",
      name: "Proposed Plot A (South Meadow)",
      size: "0.96 Hectares",
      floodRisk: "High (Zone 3)",
      sssiDistance: "Partially in SSSI (Moderate)",
      landfillDistance: "1.2 km (Low Risk)",
      verdict: "WARNING / RED FLAG",
      color: "border-red-500 bg-red-50 text-red-800",
      details: "Plot is partially situated within Flood Zone 3 (high probability of fluvial flooding) and extends into the surrounding Flood Zone 2 (medium probability). Proximity to the river poses severe structural planning risks. Furthermore, the plot boundary encroaches directly into the Stodmarsh SSSI (and SPA/SAC/Ramsar), triggering strict ecological impact constraints."
    },
    "parcel-b": {
      id: "parcel-b",
      name: "Proposed Plot B (Gravel Hill)",
      size: "1.1 Hectares",
      floodRisk: "High (Zone 3)",
      sssiDistance: "Partial Overlap (Moderate Risk)",
      landfillDistance: "Partially in Landfill boundary (moderate Risk Zone)",
      verdict: "CAUTION / REVIEW REQUIRED",
      color: "border-amber-500 bg-amber-50 text-amber-800",
      details: "Plot partially overlaps the historic municipal landfill boundary and encroaches into Flood Zone 3 (high probability of fluvial flooding). Contamination hazards and fluvial flood risks require both a gas/soil migration survey and a site-specific Flood Risk Assessment (FRA)."
    },
    "parcel-c": {
      id: "parcel-c",
      name: "Proposed Plot C (Green Ridge)",
      size: "1.0 Hectares",
      floodRisk: "Low (Outside)",
      sssiDistance: "850 meters (Negligible)",
      landfillDistance: "2.4 km (Negligible)",
      verdict: "PASS / MINIMAL CONSTRAINTS",
      color: "border-emerald-500 bg-emerald-50 text-emerald-800",
      details: "No flood zone, SSSI buffer, or historic landfill constraints identified in screened open layers. Standard site-specific checks (Phase 1 desk study) remain required prior to development."
    }
  };

  // ==================== PROJECT 2: TECHNICAL & ANALYTICAL STATE ====================
  const [lodThreshold, setLodThreshold] = useState<number>(0.07); // Dissertation optimal is ±0.07m
  const [regressionLag, setRegressionLag] = useState<0 | 1 | 2>(1); // 0, 1, 2 months

  // Exact DoD statistical metrics derived from sigma_DoD = 0.0707 m
  const erosionMetrics = useMemo(() => {
    if (Math.abs(lodThreshold - 0.05) < 0.005) {
      return {
        zScore: "0.71",
        zNote: "",
        confidence: "52%",
        confidenceExact: "52.05%",
        falsePositive: "48%",
        falsePositiveExact: "47.95%",
        tradeOff: "Too loose: below the 0.0707 m propagated survey error, allowing nearly half of unchanged pixels to appear as noise.",
        tradeOffTone: "bg-amber-50/80 border-amber-200 text-amber-900"
      };
    }
    if (Math.abs(lodThreshold - 0.15) < 0.005) {
      return {
        zScore: "2.12",
        zNote: "",
        confidence: "97%",
        confidenceExact: "96.6%",
        falsePositive: "3%",
        falsePositiveExact: "3.4%",
        tradeOff: "High statistical certainty (>95% CI), but erases genuine 7-15 cm monthly undercutting and small block plucking — underestimating total winter loss.",
        tradeOffTone: "bg-stone-100/90 border-[#2a473d]/15 text-[#1b2421]/85"
      };
    }
    if (Math.abs(lodThreshold - 0.25) < 0.005) {
      return {
        zScore: "3.54",
        zNote: "",
        confidence: "99.96%",
        confidenceExact: "",
        falsePositive: "0.04%",
        falsePositiveExact: "",
        tradeOff: "Near-zero false positives, but clips almost all gradual chalk retreat, retaining only major episodic collapses.",
        tradeOffTone: "bg-red-50/75 border-red-200 text-red-900"
      };
    }
    // Default / Optimal: ±0.07 m (Sussex dissertation standard, 1-sigma)
    return {
      zScore: "0.99",
      zNote: "approx. 1.0-sigma",
      confidence: "68%",
      confidenceExact: "67.8%",
      falsePositive: "32%",
      falsePositiveExact: "32.2%",
      tradeOff: "Selected dissertation balance: filters propagated 1-sigma error while preserving genuine 7-15 cm monthly toe abrasion (mean full-winter retreat was approx. 17 cm).",
      tradeOffTone: "bg-emerald-50/75 border-emerald-200 text-[#2a473d]"
    };
  }, [lodThreshold]);

  // Statistical R² and correlations based on lag times (Directly from the University of Sussex dissertation)
  const statsMetrics = useMemo(() => {
    switch (regressionLag) {
      case 0:
        return { 
          r2: 0.0117, 
          correlation: "Negligible (0.11)", 
          narrative: "Negligible instantaneous correlation (R² = 0.0117) between storm wave energy and same-month erosion. This proves that chalk cliff retreat is not an immediate, synchronous response but depends on cumulative failure mechanisms." 
        };
      case 1:
        return { 
          r2: 0.6669, 
          correlation: "Strong Positive (0.82)", 
          narrative: "Optimal explanatory fit (R² = 0.6669). Statistically proves a delayed one-month geomorphic response: storm waves undercut the cliff toe, creating mechanical fatigue before secondary mass-wasting failures occur." 
        };
      case 2:
        return { 
          r2: 0.1524, 
          correlation: "Weak Decay (0.39)", 
          narrative: "Correlation decays significantly past 60 days. This indicates that mechanical instability and cliff collapses occur primarily within a tight 30-day temporal window following peak winter storm events." 
        };
    }
  }, [regressionLag]);

  // ==================== PROJECT 3: WAVE ENERGY AUTOMATION STATE ====================
  const [project4Tab, setProject4Tab] = useState<"stdout" | "dataframe">("stdout");
  const [isProject4Running, setIsProject4Running] = useState<boolean>(false);
  const [project4ConsoleLogs, setProject4ConsoleLogs] = useState<string[]>([]);

  // ==================== PROJECT 4: WAVE-ONLY FORECAST & RAINFALL SENSITIVITY STATE ====================
  const [waveEnergyInput, setWaveEnergyInput] = useState<number>(1.5);
  const [energyModelTab, setEnergyModelTab] = useState<"lag-comparison" | "multivariate" | "prediction-curve">("lag-comparison");

  const waveForecastMetrics = useMemo(() => {
    // Verified 1-Period Lag Wave-Only OLS equation (EnergyRanges6 Page 2 & Project 3):
    // Erosion(t+1) = 18.12 * Energy(t) + 3.82 | MAE = 5.90 m³
    const MAE = 5.90;
    const predictedValue = 18.12 * waveEnergyInput + 3.82;
    const rangeLow = Math.max(0, predictedValue - MAE);
    const rangeHigh = predictedValue + MAE;

    let statusTitle = "LOW / BASELINE ACTIVITY";
    let statusColor = "text-emerald-800 bg-emerald-50 border-emerald-200";
    let statusMessage = "Below-average winter marine forcing. Expected cliff-toe loss remains near background levels; routine monitoring sufficient.";

    if (waveEnergyInput > 2.55) {
      statusTitle = "EXTRAPOLATED EXTREME SCENARIO";
      statusColor = "text-rose-950 bg-rose-100 border-rose-400";
      statusMessage = "Input exceeds the 2016/17 calibration maximum (2.55 MJ/m²). Linear forecast is extrapolated beyond observed data and carries wider uncertainty.";
    } else if (waveEnergyInput >= 2.0) {
      statusTitle = "ELEVATED LAGGED EROSION WATCH";
      statusColor = "text-red-800 bg-red-50 border-red-200";
      statusMessage = "High cumulative wave forcing approaching the 2016/17 observed peak (2.55 MJ/m²). Increased likelihood of elevated toe erosion and delayed failures in the next period; prioritise post-storm inspection.";
    } else if (waveEnergyInput >= 1.0) {
      statusTitle = "MODERATE / TYPICAL WINTER CONDITIONS";
      statusColor = "text-amber-800 bg-amber-50 border-amber-200";
      statusMessage = "Typical Sussex winter storm forcing (observed mean = 1.45 MJ/m²). Progressive toe undercutting expected; anticipate normal winter retreat in the following survey interval.";
    }

    return {
      predictedValue,
      predicted: predictedValue.toFixed(2),
      rangeLow: rangeLow.toFixed(2),
      rangeHigh: rangeHigh.toFixed(2),
      statusTitle,
      statusColor,
      statusMessage
    };
  }, [waveEnergyInput]);

  const runProject4Pipeline = () => {
    setProject4Tab("stdout");
    setIsProject4Running(true);
    setProject4ConsoleLogs([
      ">>> python wave_energy_regressor.py",
      "Loading deterministic pandas/numpy/scipy pipeline..."
    ]);

    const t0 = performance.now();

    // Exact verified EnergyRanges6 monthly totals & constants from wave_energy_regressor.py
    const RHO_SEAWATER = 1020.0;
    const GRAVITY = 9.81;
    const CRITICAL_THRESHOLD_ODN = 3.2;
    const CRITICAL_ENERGY_J_M2 = 0.125 * RHO_SEAWATER * GRAVITY * (CRITICAL_THRESHOLD_ODN ** 2);

    const VERIFIED_ENERGY_MJ_M2 = [
      0.74861543, 0.89764698, 2.55167949, 1.84381277,
      1.08504312, 2.07077158, 0.94427448, 0.49886538
    ];
    const VERIFIED_EROSION_M3: (number | null)[] = [
      null, 19.31, 20.33, 42.64, 28.28, 23.93, 59.37, 16.67
    ];

    const gammaLanczos = (z: number): number => {
      const p = [
        676.5203681218851, -1259.1392167224028, 771.32342877765313,
        -176.61502916214059, 12.507343278686905, -0.13857109526572012,
        9.9843695780195716e-6, 1.5056327351493116e-7
      ];
      if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaLanczos(1 - z));
      const zm = z - 1;
      let x = 0.99999999999980993;
      for (let i = 0; i < p.length; i++) x += p[i] / (zm + i + 1);
      const t = zm + p.length - 0.5;
      return Math.sqrt(2 * Math.PI) * Math.pow(t, zm + 0.5) * Math.exp(-t) * x;
    };

    const twoTailedTPValue = (tVal: number, df: number): number => {
      const absT = Math.abs(tVal);
      const coef = gammaLanczos((df + 1) / 2) / (Math.sqrt(df * Math.PI) * gammaLanczos(df / 2));
      const steps = 4000;
      const h = absT / steps;
      const pdf = (u: number) => coef * Math.pow(1 + (u * u) / df, -(df + 1) / 2);
      let sum = pdf(0) + pdf(absT);
      for (let i = 1; i < steps; i++) {
        sum += (i % 2 === 1 ? 4 : 2) * pdf(i * h);
      }
      const cdf = 0.5 + (h / 3) * sum;
      return Math.max(0, 2 * (1 - cdf));
    };

    const runLagRegression = (lag: number) => {
      const xRaw = lag === 0 ? VERIFIED_ENERGY_MJ_M2 : VERIFIED_ENERGY_MJ_M2.slice(0, -lag);
      const yRaw = lag === 0 ? VERIFIED_EROSION_M3 : VERIFIED_EROSION_M3.slice(lag);
      const x: number[] = [];
      const y: number[] = [];
      for (let i = 0; i < xRaw.length; i++) {
        const yVal = yRaw[i];
        if (yVal !== null && !Number.isNaN(xRaw[i]) && !Number.isNaN(yVal)) {
          x.push(xRaw[i]);
          y.push(yVal);
        }
      }
      const n = x.length;
      const df = n - 2;
      const mx = x.reduce((a, b) => a + b, 0) / n;
      const my = y.reduce((a, b) => a + b, 0) / n;
      const sxx = x.reduce((acc, a) => acc + (a - mx) ** 2, 0);
      const syy = y.reduce((acc, b) => acc + (b - my) ** 2, 0);
      const sxy = x.reduce((acc, a, idx) => acc + (a - mx) * (y[idx] - my), 0);
      const slope = sxy / sxx;
      const intercept = my - slope * mx;
      const r = sxy / Math.sqrt(sxx * syy);
      const r2 = r * r;
      const mae = y.reduce((acc, b, idx) => acc + Math.abs(b - (slope * x[idx] + intercept)), 0) / n;
      const tStat = r * Math.sqrt(df / (1 - r2));
      const pValue = twoTailedTPValue(tStat, df);

      const rankValues = (vals: number[]) => {
        const indexed = vals.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
        const out = new Array<number>(vals.length);
        indexed.forEach((item, rankIdx) => {
          out[item.i] = rankIdx + 1;
        });
        return out;
      };
      const rx = rankValues(x);
      const ry = rankValues(y);
      const mrx = rx.reduce((a, b) => a + b, 0) / n;
      const mry = ry.reduce((a, b) => a + b, 0) / n;
      const srxy = rx.reduce((acc, a, idx) => acc + (a - mrx) * (ry[idx] - mry), 0);
      const srxx = rx.reduce((acc, a) => acc + (a - mrx) ** 2, 0);
      const sryy = ry.reduce((acc, b) => acc + (b - mry) ** 2, 0);
      const spearmanR = srxy / Math.sqrt(srxx * sryy);
      const tSpearman = spearmanR * Math.sqrt(df / (1 - spearmanR * spearmanR));
      const spearmanP = twoTailedTPValue(tSpearman, df);

      return { n, df, slope, intercept, r, r2, pValue, mae, spearmanR, spearmanP };
    };

    const lag1 = runLagRegression(1);
    const lag2 = runLagRegression(2);
    const elapsedMs = performance.now() - t0;

    let time = 220;
    const appendLog = (msg: string, delay: number) => {
      setTimeout(() => {
        setProject4ConsoleLogs(prev => [...prev, msg]);
      }, delay);
    };

    appendLog("Running verified EnergyRanges6 monthly totals (8 UAV survey intervals, Sept 2016 – May 2017).", time);
    appendLog(`Critical threshold: 3.2 m ODN (CD -> ODN: -3.52 m) | Ω_crit = ${CRITICAL_ENERGY_J_M2.toFixed(3)} J/m²`, time + 180);
    appendLog("", time + 260);
    appendLog(`--- 1-Period Lag Regression (n=${lag1.n}, df=${lag1.df}) ---`, time + 360);
    appendLog(`Formula: Erosion(t+1) = ${lag1.slope.toFixed(2)} * Energy(t) + ${lag1.intercept.toFixed(2)}`, time + 520);
    appendLog(`Pearson r = ${lag1.r.toFixed(4)} | R² = ${lag1.r2.toFixed(4)} (${(lag1.r2 * 100).toFixed(2)}%) | p = ${lag1.pValue.toFixed(4)} | MAE = ${lag1.mae.toFixed(2)} m³`, time + 680);
    appendLog(`Spearman rs = ${lag1.spearmanR.toFixed(3)} | p = ${lag1.spearmanP.toFixed(4)}`, time + 820);
    appendLog("", time + 900);
    appendLog(`--- 2-Period Lag Regression (n=${lag2.n}, df=${lag2.df}) ---`, time + 1000);
    appendLog(`Formula: Erosion(t+2) = ${lag2.slope.toFixed(2)} * Energy(t) + ${lag2.intercept.toFixed(2)}`, time + 1140);
    appendLog(`Pearson r = ${lag2.r.toFixed(4)} | R² = ${lag2.r2.toFixed(4)} (${(lag2.r2 * 100).toFixed(2)}%) | p = ${lag2.pValue.toFixed(4)} | MAE = ${lag2.mae.toFixed(2)} m³`, time + 1280);
    appendLog("", time + 1360);
    appendLog(`Completed deterministic regression check in ${elapsedMs.toFixed(2)} ms.`, time + 1440);

    setTimeout(() => {
      setIsProject4Running(false);
    }, time + 1540);
  };

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#e6e3dd]/20 border-y border-[#2a473d]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 mb-4 text-[#4a6b5d] font-semibold text-xs tracking-wider uppercase animate-fade-in">
            <Layers className="w-4 h-4 text-[#bda373]" />
            GIS Portfolio Strategy Deliverables
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#1b2421] mb-4">
            Interactive Geomorphology &amp; Mapping Exhibits
          </h2>
          <p className="text-[#1b2421]/75 leading-relaxed">
            Hiring managers are invited to explore the Interactive GIS Case Studies below representing Isabella McInnes&apos;s coursework, placement work, and post-dissertation analytical extensions. These models showcase environmental due diligence, coastal photogrammetry, and Python &amp; Excel statistical automation.
          </p>
        </div>

        {/* Dissertation Summary Poster, Podcast & Cliff Erosion Animation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
          <a
            href="/assets/aistudio/AN_ASSESSMENT_OF_WINTER_STORM_DAMAGE_AT_TELSCOMBE_CLIFFS_Poster_6b857e2f.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 pr-5 bg-[#fcfbf9] hover:bg-white rounded-2xl border border-[#2a473d]/15 hover:border-[#2a473d]/35 shadow-sm hover:shadow-md transition-all duration-200 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a473d]"
          >
            <div className="relative w-24 sm:w-28 xl:w-24 aspect-[1/1.414] shrink-0 rounded-lg overflow-hidden border border-[#2a473d]/15 bg-[#e6e3dd]/40 shadow-sm">
              <img
                src="/assets/aistudio/dissertation_poster_thumb.jpg"
                alt="Thumbnail of An Assessment of Winter Storm Damage at Telscombe Cliffs Dissertation Poster"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#1b2421]/0 group-hover:bg-[#1b2421]/10 transition-colors duration-200" />
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center gap-2 text-[#1b2421] group-hover:text-[#2a473d] transition-colors">
                <span className="font-display font-bold text-lg leading-snug">
                  View Dissertation Summary Poster
                </span>
                <ExternalLink className="w-4 h-4 text-[#bda373] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="text-xs text-[#1b2421]/75 leading-relaxed">
                An Assessment of Winter Storm Damage at Telscombe Cliffs Using UAV-SfM Photogrammetry
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#4a6b5d] font-medium pt-0.5">
                <span>BSc Geography</span>
                <span aria-hidden="true">·</span>
                <span>PDF Poster</span>
                <span aria-hidden="true">·</span>
                <span>Opens in new window</span>
              </div>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setIsPodcastModalOpen(true)}
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 pr-5 bg-[#fcfbf9] hover:bg-white rounded-2xl border border-[#2a473d]/15 hover:border-[#2a473d]/35 shadow-sm hover:shadow-md transition-all duration-200 w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a473d]"
          >
            <div className="relative w-24 sm:w-28 xl:w-24 aspect-[1/1.414] shrink-0 rounded-lg overflow-hidden border border-[#2a473d]/20 bg-[#0d1117] shadow-sm flex items-center justify-center">
              <video
                src="/assets/aistudio/IM-Portfolio_32aa0cd2.mp4#t=6.5"
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/75 via-transparent to-[#0d1117]/20 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-[#bda373] group-hover:bg-[#fcfbf9] text-[#1b2421] flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
              </div>
              <span className="absolute bottom-1.5 right-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/75 text-[#fcfbf9]">
                5:01
              </span>
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center gap-2 text-[#1b2421] group-hover:text-[#2a473d] transition-colors">
                <span className="font-display font-bold text-lg leading-snug">
                  The Delayed Collapse of Telscombe Cliffs Podcast
                </span>
                <Headphones className="w-4 h-4 text-[#bda373] shrink-0 transition-transform duration-200 group-hover:scale-110" />
              </div>
              <p className="text-xs text-[#1b2421]/75 leading-relaxed">
                Narrated audio summary of Isabella&apos;s Sussex dissertation, exploring winter wave energy, UAV-SfM cliff monitoring, and delayed chalk collapse.
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#4a6b5d] font-medium pt-0.5">
                <span>BSc Geography</span>
                <span aria-hidden="true">·</span>
                <span>Audio Podcast (Captioned)</span>
                <span aria-hidden="true">·</span>
                <span>Click to play</span>
              </div>
            </div>
          </button>

          <button
            ref={mainGifButtonRef}
            type="button"
            onClick={() => {
              setGifModalRunId(Date.now());
              setIsGifModalOpen(true);
            }}
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 pr-5 bg-[#fcfbf9] hover:bg-white rounded-2xl border border-[#2a473d]/15 hover:border-[#2a473d]/35 shadow-sm hover:shadow-md transition-all duration-200 w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a473d]"
          >
            <div className="relative w-full sm:w-40 xl:w-32 aspect-video shrink-0 rounded-lg overflow-hidden border border-[#2a473d]/15 bg-[#e6e3dd]/40 shadow-sm">
              <img
                src={
                  hasPlayedMainGif
                    ? "/assets/aistudio/map_transition_once.gif?view=main"
                    : "/assets/aistudio/map_transition_first_frame.jpg"
                }
                alt="Animated map transition to Telscombe Cliffs coastal erosion"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#1b2421]/0 group-hover:bg-[#1b2421]/15 transition-colors duration-200 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1b2421]/75 text-[#fcfbf9] p-2 rounded-full">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center gap-2 text-[#1b2421] group-hover:text-[#2a473d] transition-colors">
                <span className="font-display font-bold text-lg leading-snug">
                  Cliff Erosion Map for December-January
                </span>
                <Maximize2 className="w-4 h-4 text-[#bda373] shrink-0 transition-transform duration-200 group-hover:scale-110" />
              </div>
              <p className="text-xs text-[#1b2421]/75 leading-relaxed">
                Animated Winter Storm erosion at Telscombe Cliffs using ESRI ArcGIS
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#4a6b5d] font-medium pt-0.5">
                <span>Animated Visual</span>
                <span aria-hidden="true">·</span>
                <span>Click to enlarge</span>
              </div>
            </div>
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8 bg-[#e6e3dd]/10 p-4 rounded-xl border border-[#2a473d]/5">
          <span className="text-xs font-bold text-[#4a6b5d] uppercase tracking-wider">Filter Work Domain:</span>
          <div className="flex flex-wrap gap-2">
            {["All", "Spatial Analysis", "Remote Sensing", "Environmental"].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  const filtered = PROJECTS.filter(p => cat === "All" || PROJECT_CATEGORIES[p.id]?.includes(cat));
                  if (filtered.length > 0 && !filtered.some(p => p.id === activeTab)) {
                    setActiveTab(filtered[0].id);
                    setSelectedParcel("parcel-a");
                  }
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#2a473d] text-[#fcfbf9] shadow-sm'
                    : 'bg-white hover:bg-[#e6e3dd] text-[#4a6b5d] hover:text-[#1b2421] border border-[#2a473d]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex flex-col sm:flex-row gap-2 border-b border-[#2a473d]/10 pb-4 mb-10 overflow-x-auto scrollbar-thin">
          {filteredProjects.map((project) => {
            const IconComponent = getProjectCategoryIcon(project.id);
            return (
              <button
                key={project.id}
                onClick={() => {
                  setActiveTab(project.id);
                  setSelectedParcel("parcel-a");
                }}
                className={`px-5 py-3 rounded-xl font-sans text-sm font-bold tracking-wide transition-all duration-300 text-left shrink-0 cursor-pointer flex items-center justify-between gap-3 shadow-sm hover:-translate-y-0.5 hover:shadow-md ${
                  activeTab === project.id
                    ? 'bg-[#2a473d] text-[#fcfbf9] border border-[#2a473d]'
                    : 'bg-white text-[#4a6b5d] hover:bg-[#e6e3dd]/50 hover:text-[#1b2421] border border-[#2a473d]/10'
                }`}
              >
                <div className="flex items-center gap-2">
                  <IconComponent className={`w-4 h-4 ${activeTab === project.id ? 'text-[#bda373]' : 'text-[#4a6b5d]'}`} />
                  <span>{project.subtitle}</span>
                </div>
                <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${
                  activeTab === project.id ? 'bg-[#bda373]/30 text-[#fcfbf9]' : 'bg-[#e6e3dd] text-[#4a6b5d]'
                }`}>
                  {project.id === 'commercial-app' ? 'Due Diligence' : 
                   project.id === 'technical-app' ? 'Remote Sensing' : 
                   project.id === 'wave-energy-app' ? 'Automation' : 'Climate Analytics'}
                </span>
              </button>
            );
          })}
        </div>

        {/* ACTIVE PROJECT CARD WORKSPACE */}
        <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative">
          
          {/* LEFT PANEL: Context Narrative (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#2a473d]/10 flex flex-col justify-between bg-stone-50">
            {PROJECTS.map((p) => {
              if (p.id !== activeTab) return null;
              const IconComponent = getProjectCategoryIcon(p.id);
              return (
                <div key={p.id} className="space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#bda373]/20 text-[#2a473d] rounded-md text-[10px] font-bold tracking-wider uppercase mb-3 border border-[#2a473d]/5">
                      <IconComponent className="w-3.5 h-3.5 text-[#bda373]" />
                      {p.focus}
                    </span>
                    <h3 className="text-2xl font-display font-bold text-[#1b2421]">{p.title}</h3>
                    <p className="text-sm font-semibold text-[#4a6b5d] mt-1">{p.subtitle}</p>
                  </div>

                  <div className="space-y-4 text-sm text-[#1b2421]/80">
                    <div className="bg-stone-100 p-4 rounded-xl border border-[#2a473d]/5">
                      <h4 className="font-bold text-[#2a473d] text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#bda373]" />
                        Professional Objective
                      </h4>
                      <p className="italic leading-relaxed text-xs">
                        &quot;{p.id === "wave-energy-app" ? (
                          <>To automate the calculation of cumulative excess wave energy (&Omega;<sub>e</sub>) above the critical geomorphic threshold (3.2 m ODN) and reproduce the 1-period lagged regression model in Python.</>
                        ) : p.objective}&quot;
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-[#2a473d] text-xs uppercase tracking-wider mb-1">Methodology &amp; Process</h4>
                      <p className="leading-relaxed text-xs">{p.process}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-[#2a473d] text-xs uppercase tracking-wider mb-1">Impact / Deliverable</h4>
                      <p className="leading-relaxed text-xs font-medium text-[#2a473d]">{p.impact}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-[#2a473d] text-xs uppercase tracking-wider mb-2">Technologies Deployed</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tools.map((t, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-[#2a473d]/5 text-[#2a473d] font-sans font-semibold rounded text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ZOOM-TO-DETAIL TRIGGER BUTTON */}
                  <div className="pt-4 border-t border-[#2a473d]/10">
                    <button
                      onClick={() => setZoomedProject(p.id)}
                      className="w-full py-3 bg-[#2a473d] hover:bg-[#1b2421] text-[#fcfbf9] rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 border border-[#2a473d]/20 cursor-pointer shadow-sm group hover:scale-[1.02]"
                    >
                      <Maximize2 className="w-4 h-4 text-[#bda373] group-hover:rotate-12 transition-transform" />
                      Zoom to Spatial Analysis Detail
                    </button>
                  </div>
                </div>
              );
            })}

            {/* General TALDOGS / Pipeline Reminder of Professional Standards */}
            <div className="mt-8 pt-6 border-t border-[#2a473d]/10 text-[10px] text-[#4a6b5d] flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-[#bda373] shrink-0" />
              <div>
                {activeTab === "technical-app" ? (
                  <>
                    <span className="block font-bold text-[#1b2421]">Interactive LoD Sensitivity Explorer</span>
                    <span className="block text-[#1b2421]/60 mt-0.5">Demonstrates how propagating LOD Threshold error shifts Z-score, confidence level, and false-positive risk across thresholds.</span>
                  </>
                ) : activeTab === "wave-energy-app" ? (
                  <>
                    <span className="block font-bold text-[#1b2421]">Reproducible Data Pipeline</span>
                    <span className="block text-[#1b2421]/60 mt-0.5">Demonstrates translating a manual dissertation Excel workbook into a clean, auditable Python script with repeatable datum conversion, threshold filtering, and statistical outputs.</span>
                  </>
                ) : activeTab === "energy-analytics" ? (
                  <>
                    <span className="block font-bold text-[#1b2421]">Statistical Model Validation</span>
                    <span className="block text-[#1b2421]/60 mt-0.5">Demonstrates lag selection, Adjusted R² overfitting checks, and MAE error bounds.</span>
                  </>
                ) : (
                  <>
                    <span className="block font-bold text-[#1b2421]">Standard Professional Cartography</span>
                    <span className="block text-[#1b2421]/60 mt-0.5">This interactive web map demonstrates professional cartographic elements, including real coordinate indices, dynamic layers, north orientation arrows, and strict scale calculations.</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Interactive Simulation Studio (7 cols) */}
          <div className="lg:col-span-7 bg-[#e6e3dd]/20 p-6 sm:p-8 flex flex-col justify-center items-center relative overflow-hidden min-h-[520px]">
            
            {/* ---------------- PROJECT 1: ENVIRONMENTAL DUE DILIGENCE SIMULATION ---------------- */}
            {activeTab === "commercial-app" && (
              <div className="w-full flex flex-col gap-5 h-full justify-between">
                
                {/* Map Control Board */}
                <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a473d] mb-1.5 flex items-center gap-2">
                      <Compass className="w-3.5 h-3.5 text-[#bda373]" />
                      Interactive GIS Layers
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      <label className="flex items-center gap-1.5 text-xs text-[#4a6b5d] font-bold cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={showLandfill}
                          onChange={(e) => setShowLandfill(e.target.checked)}
                          className="rounded text-[#2a473d] focus:ring-[#2a473d] h-4 w-4 cursor-pointer"
                        />
                        Historic Landfills
                      </label>
                      <label className="flex items-center gap-1.5 text-xs text-[#4a6b5d] font-bold cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={showSSSI}
                          onChange={(e) => setShowSSSI(e.target.checked)}
                          className="rounded text-[#2a473d] focus:ring-[#2a473d] h-4 w-4 cursor-pointer"
                        />
                        SSSI Buffer Zones
                      </label>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a473d] mb-1.5">Fluvial Flood Model</h4>
                    <div className="flex gap-1">
                      {(["none", "zone2", "zone3"] as const).map((level) => (
                        <button
                          key={level}
                          onClick={() => setFloodZoneLevel(level)}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wide transition-all cursor-pointer ${
                            floodZoneLevel === level 
                              ? 'bg-[#2a473d] text-[#fcfbf9]' 
                              : 'bg-[#e6e3dd]/80 text-[#4a6b5d] hover:bg-[#e6e3dd]'
                          }`}
                        >
                          {level === "none" ? "Zone 1" : level === "zone2" ? "Zone 2" : "Zone 3"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Real MAGIC / OS Map Canvas with Interactive GIS Overlays */}
                <div className="bg-[#fcfbf9] border border-[#2a473d]/15 rounded-xl overflow-hidden shadow-inner flex flex-col">
                  <div className="relative w-full aspect-[1000/581] bg-[#e6e3dd]/40 overflow-hidden">
                    {/* Base Real Map Image (Stodmarsh SSSI, River & Lakes in Blue, Flood Area in Red) */}
                    <img
                      src="https://storage.googleapis.com/my-app-assets-legaldm/SSSI.jpg"
                      alt="Stodmarsh SSSI Environmental Due Diligence Map showing blue river and lakes, red flood zone, hatched blue SSSI unit, and Higham Farm House"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-fill block select-none"
                    />

                    {/* Cartographic Title Block */}
                    <div className="absolute top-6 left-10 sm:top-7 sm:left-11 bg-[#fcfbf9]/95 border border-[#2a473d]/15 px-2.5 py-1 rounded text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#2a473d] shadow-sm z-20 pointer-events-none">
                      Due Diligence Plot Assessment — Stodmarsh SSSI (OSGB36)
                    </div>

                    {/* Interactive SVG GIS Overlay (1:1 aligned to 1000x581 map coordinate grid) */}
                    <svg
                      className="absolute inset-0 w-full h-full z-10"
                      viewBox="0 0 1000 581"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <pattern
                          id="landfill-hatch"
                          width="12"
                          height="12"
                          patternTransform="rotate(45 0 0)"
                          patternUnits="userSpaceOnUse"
                        >
                          <line x1="0" y1="0" x2="0" y2="12" stroke="#b45309" strokeWidth="2.5" strokeOpacity="0.45" />
                        </pattern>
                        <pattern
                          id="sssi-buffer-hatch"
                          width="10"
                          height="10"
                          patternTransform="rotate(-45 0 0)"
                          patternUnits="userSpaceOnUse"
                        >
                          <line x1="0" y1="0" x2="0" y2="10" stroke="#0284c7" strokeWidth="2" strokeOpacity="0.4" />
                        </pattern>
                      </defs>

                      {/* SSSI AREA UNIT & 50M BUFFER (Aligned to Hatched Blue Stodmarsh SSSI) */}
                      {showSSSI && (
                        <g className="pointer-events-none">
                          {/* Hatched Blue SSSI Perimeter Highlight */}
                          <path
                            d="M 0 232 L 200 165 L 350 115 L 555 24 L 1000 24 L 1000 148 L 920 200 L 840 235 L 785 225 L 720 275 L 655 310 L 520 330 L 485 360 L 480 405 L 445 435 L 335 462 L 280 455 L 200 495 L 120 535 L 0 540 Z"
                            fill="url(#sssi-buffer-hatch)"
                            stroke="#0284c7"
                            strokeWidth="3"
                            strokeDasharray="10 6"
                          />
                          {/* 50m Statutory Buffer Corridor along Southern SSSI Edge */}
                          <path
                            d="M 280 468 L 340 474 L 452 446 L 492 412 L 498 368 L 528 342 L 662 322 L 730 286 L 792 238 L 846 246 L 928 212 L 1000 162"
                            fill="none"
                            stroke="#0369a1"
                            strokeWidth="2.5"
                            strokeDasharray="5 5"
                            opacity="0.85"
                          />
                          {/* Callout Label near Stodmarsh SSSI */}
                          <rect x="262" y="198" width="212" height="26" rx="5" fill="rgba(255, 255, 255, 0.92)" stroke="#0284c7" strokeWidth="1.5" />
                          <text x="368" y="215" fontSize="13" fill="#0369a1" fontWeight="800" textAnchor="middle">
                            Stodmarsh SSSI (50m Buffer)
                          </text>
                        </g>
                      )}

                      {/* FLOOD ZONE 3 (Full Red Flood Area + High-Risk Envelope) */}
                      {floodZoneLevel === "zone3" && (
                        <g className="pointer-events-none">
                          <path
                            d="M 374 420 Q 390 434 430 424 Q 462 408 480 374 L 490 348 Q 505 338 548 332 L 662 314 L 706 306 L 732 280 L 760 252 L 758 206 L 710 192 L 688 206 L 660 212 L 638 242 L 615 248 L 600 242 L 570 260 L 535 276 L 480 284 L 456 290 L 442 312 L 410 312 L 382 320 L 380 356 L 382 388 Z"
                            fill="rgba(220, 38, 38, 0.28)"
                            stroke="#dc2626"
                            strokeWidth="3.5"
                          />
                          <rect x="492" y="294" width="168" height="24" rx="5" fill="rgba(127, 29, 29, 0.9)" stroke="#fca5a5" strokeWidth="1.2" />
                          <text x="576" y="310" fontSize="12.5" fill="#ffffff" fontWeight="800" textAnchor="middle">
                            Flood Zone 3 (High Risk)
                          </text>
                        </g>
                      )}

                      {/* FLOOD ZONE 2 (Inner Red Flood Core / Moderate Risk Model) */}
                      {floodZoneLevel === "zone2" && (
                        <g className="pointer-events-none">
                          <path
                            d="M 392 406 Q 406 416 428 408 Q 450 392 462 365 L 474 334 Q 492 324 536 318 L 642 302 L 682 292 L 704 268 L 728 244 L 726 218 L 698 212 L 672 224 L 648 254 L 615 262 L 576 274 L 538 288 L 486 298 L 458 318 L 420 326 L 396 334 L 396 372 Z"
                            fill="rgba(185, 28, 28, 0.32)"
                            stroke="#991b1b"
                            strokeWidth="3"
                            strokeDasharray="8 5"
                          />
                          <rect x="484" y="294" width="184" height="24" rx="5" fill="rgba(153, 27, 27, 0.9)" stroke="#fecaca" strokeWidth="1.2" />
                          <text x="576" y="310" fontSize="12.5" fill="#ffffff" fontWeight="800" textAnchor="middle">
                            Flood Zone 2 (Core Extent)
                          </text>
                        </g>
                      )}

                      {/* HISTORIC LANDFILL (South of Map at Higham Farm House) */}
                      {showLandfill && (
                        <g className="pointer-events-none">
                          <circle
                            cx="478"
                            cy="482"
                            r="56"
                            fill="rgba(245, 158, 11, 0.28)"
                            stroke="#b45309"
                            strokeWidth="3"
                            strokeDasharray="8 5"
                          />
                          <circle
                            cx="478"
                            cy="482"
                            r="56"
                            fill="url(#landfill-hatch)"
                          />
                          <rect x="380" y="534" width="196" height="24" rx="5" fill="rgba(255, 251, 235, 0.95)" stroke="#d97706" strokeWidth="1.5" />
                          <text x="478" y="550" fontSize="12" fill="#92400e" fontWeight="800" textAnchor="middle">
                            Historic Landfill (Higham Farm)
                          </text>
                        </g>
                      )}

                      {/* INTERACTIVE PARCELS (Polygons aligned to real map features) */}
                      {/* PARCEL A (South Meadow — Overlaps Red Flood Zone 3 & SSSI 50m Buffer) */}
                      <g className="cursor-pointer group" onClick={() => setSelectedParcel("parcel-a")}>
                        <polygon
                          points="706,252 760,236 776,282 722,298"
                          fill={selectedParcel === "parcel-a" ? "rgba(239, 68, 68, 0.45)" : "rgba(189, 163, 115, 0.45)"}
                          stroke={selectedParcel === "parcel-a" ? "#dc2626" : "#1b2421"}
                          strokeWidth={selectedParcel === "parcel-a" ? "4" : "2.5"}
                          className="transition-all duration-200"
                        />
                        <circle
                          cx="741"
                          cy="267"
                          r="14"
                          fill={selectedParcel === "parcel-a" ? "#dc2626" : "#fcfbf9"}
                          stroke={selectedParcel === "parcel-a" ? "#ffffff" : "#1b2421"}
                          strokeWidth="2"
                        />
                        <text
                          x="741"
                          y="272"
                          fontSize="15"
                          fontWeight="800"
                          fill={selectedParcel === "parcel-a" ? "#ffffff" : "#1b2421"}
                          textAnchor="middle"
                          className="pointer-events-none"
                        >
                          A
                        </text>
                      </g>

                      {/* PARCEL B (Gravel Hill — Overlaps Higham Farm Historic Landfill & Red Flood Zone Edge) */}
                      <g className="cursor-pointer group" onClick={() => setSelectedParcel("parcel-b")}>
                        <polygon
                          points="445,402 504,394 514,442 455,450"
                          fill={selectedParcel === "parcel-b" ? "rgba(245, 158, 11, 0.5)" : "rgba(189, 163, 115, 0.45)"}
                          stroke={selectedParcel === "parcel-b" ? "#d97706" : "#1b2421"}
                          strokeWidth={selectedParcel === "parcel-b" ? "4" : "2.5"}
                          className="transition-all duration-200"
                        />
                        <circle
                          cx="479"
                          cy="422"
                          r="14"
                          fill={selectedParcel === "parcel-b" ? "#d97706" : "#fcfbf9"}
                          stroke={selectedParcel === "parcel-b" ? "#ffffff" : "#1b2421"}
                          strokeWidth="2"
                        />
                        <text
                          x="479"
                          y="427"
                          fontSize="15"
                          fontWeight="800"
                          fill={selectedParcel === "parcel-b" ? "#ffffff" : "#1b2421"}
                          textAnchor="middle"
                          className="pointer-events-none"
                        >
                          B
                        </text>
                      </g>

                      {/* PARCEL C (Green Ridge — Clear Dry Agricultural Land) */}
                      <g className="cursor-pointer group" onClick={() => setSelectedParcel("parcel-c")}>
                        <polygon
                          points="776,360 842,350 854,398 788,408"
                          fill={selectedParcel === "parcel-c" ? "rgba(16, 185, 129, 0.45)" : "rgba(189, 163, 115, 0.45)"}
                          stroke={selectedParcel === "parcel-c" ? "#059669" : "#1b2421"}
                          strokeWidth={selectedParcel === "parcel-c" ? "4" : "2.5"}
                          className="transition-all duration-200"
                        />
                        <circle
                          cx="815"
                          cy="379"
                          r="14"
                          fill={selectedParcel === "parcel-c" ? "#059669" : "#fcfbf9"}
                          stroke={selectedParcel === "parcel-c" ? "#ffffff" : "#1b2421"}
                          strokeWidth="2"
                        />
                        <text
                          x="815"
                          y="384"
                          fontSize="15"
                          fontWeight="800"
                          fill={selectedParcel === "parcel-c" ? "#ffffff" : "#1b2421"}
                          textAnchor="middle"
                          className="pointer-events-none"
                        >
                          C
                        </text>
                      </g>
                    </svg>
                  </div>

                  {/* Map Key / Legend Bar */}
                  <div className="px-3.5 py-2 bg-[#fcfbf9] border-t border-[#2a473d]/10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[10px] font-semibold text-[#1b2421]/80">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm bg-[#60a5fa] border border-[#2563eb]" />
                        River &amp; Lakes
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm bg-[#dc2626] border border-[#991b1b]" />
                        Flood Area
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm border border-[#0284c7] bg-[repeating-linear-gradient(-45deg,#bae6fd,#bae6fd_2px,#0284c7_2px,#0284c7_4px)]" />
                        SSSI Unit (Hatched Blue)
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-sm bg-amber-400/40 border border-dashed border-amber-700" />
                        Historic Landfill (Higham Farm)
                      </span>
                    </div>
                    <span className="text-[9px] text-[#4a6b5d]">
                      Illustrative due diligence demonstration based on public open datasets.
                    </span>
                  </div>

                  {/* Interactive Prompt & Quick Parcel Selector */}
                  <div className="bg-[#1b2421] text-white px-3.5 py-2.5 text-[11px] sm:text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <Info className="w-4 h-4 text-[#bda373] shrink-0" />
                      <div>
                        <span className="block font-bold text-[#fcfbf9] leading-tight">Click A, B, or C on the Map to Execute Spatial Join &amp; Generate RALR Report</span>
                        <span className="block text-stone-300 text-[10px] mt-0.5 leading-normal">Toggle historic landfills, SSSI buffers, and flood zones above to inspect liability overlaps.</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {([
                        { id: "parcel-a", label: "Plot A" },
                        { id: "parcel-b", label: "Plot B" },
                        { id: "parcel-c", label: "Plot C" }
                      ] as const).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedParcel(item.id)}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            selectedParcel === item.id
                              ? "bg-[#bda373] text-[#1b2421]"
                              : "bg-white/10 text-[#fcfbf9] hover:bg-white/20"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Generated RALR Report (TALDOGS standard) */}
                <div className={`p-4 border rounded-xl shadow-sm transition-all duration-300 ${parcelsData[selectedParcel].color}`}>
                  <div className="flex justify-between items-center border-b border-current/20 pb-1.5 mb-2.5 gap-2 flex-wrap">
                    <span className="font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-4 h-4" />
                      Residential Agricultural Land Report (RALR) — {parcelsData[selectedParcel].name}
                    </span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 border border-current rounded-md font-mono">
                      {parcelsData[selectedParcel].verdict}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-bold font-mono text-stone-700 mb-2">
                    <div>Area Size: <span className="text-[#2a473d]">{parcelsData[selectedParcel].size}</span></div>
                    <div>Fluvial Flood Risk: <span className="text-[#2a473d]">{parcelsData[selectedParcel].floodRisk}</span></div>
                    <div>SSSI Proximity: <span className="text-[#2a473d]">{parcelsData[selectedParcel].sssiDistance}</span></div>
                    <div>Historic Landfill: <span className="text-[#2a473d]">{parcelsData[selectedParcel].landfillDistance}</span></div>
                  </div>
                  <p className="text-xs text-[#1b2421]/90 leading-relaxed italic">
                    "{parcelsData[selectedParcel].details}"
                  </p>
                </div>

              </div>
            )}

            {/* ---------------- PROJECT 2: VOLUMETRIC CLIFF EROSION & NOISE FILTERING ---------------- */}
            {activeTab === "technical-app" && (
              <div className="w-full flex flex-col gap-6">
                
                {/* Level of Detection (LoD) slider controls */}
                <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm flex flex-col gap-3">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a473d] border-b border-[#2a473d]/5 pb-1.5 flex items-center gap-2">
                    <Sliders className="w-3.5 h-3.5 text-[#bda373]" />
                    DEM of Difference (DoD) - Level of Detection (LoD) Filter
                  </h4>
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center text-xs font-bold text-[#4a6b5d]">
                      <span>Select Level of Detection (LoD) Threshold:</span>
                      <span className="text-[#2a473d] font-mono bg-[#2a473d]/10 px-3 py-1 rounded border border-[#2a473d]/10">
                        Active Threshold: ±{lodThreshold.toFixed(2)}m
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { val: 0.05, label: "±0.05 m (Relaxed)", desc: "High false-positive noise risk" },
                        { val: 0.07, label: "±0.07 m (Default - Optimal)", desc: "Sussex dissertation standard (1-sigma)" },
                        { val: 0.15, label: "±0.15 m (Conservative)", desc: "High confidence; clips small losses" },
                        { val: 0.25, label: "±0.25 m (Extreme)", desc: "Severe clipping of genuine erosion" }
                      ].map((item) => (
                        <button
                          key={item.val}
                          onClick={() => setLodThreshold(item.val)}
                          className={`p-2 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                            Math.abs(lodThreshold - item.val) < 0.005
                              ? "bg-[#2a473d] text-white border-[#2a473d] shadow-sm"
                              : "bg-[#fcfbf9] text-[#4a6b5d] border-stone-200 hover:bg-stone-50"
                          }`}
                        >
                          <span className="block font-bold text-xs">{item.label}</span>
                          <span className="block text-[9px] opacity-80 leading-normal mt-0.5">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Real-time LoD Statistical Trade-off Cards & Dissertation Summary Strip */}
                <div className="flex flex-col gap-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm text-center">
                      <span className="block text-[9px] font-bold text-[#4a6b5d] uppercase tracking-wider">Z-Score</span>
                      <span className="block text-xl font-bold text-[#2a473d] mt-1">
                        {erosionMetrics.zScore}
                        {erosionMetrics.zNote && (
                          <span className="block text-[10px] font-semibold text-[#4a6b5d] mt-0.5">({erosionMetrics.zNote})</span>
                        )}
                      </span>
                      <span className="block text-[9px] text-stone-400 mt-1">LoD divided by 0.0707 m error</span>
                    </div>
                    <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm text-center">
                      <span className="block text-[9px] font-bold text-[#4a6b5d] uppercase tracking-wider">Confidence Level</span>
                      <span className="block text-xl font-bold text-emerald-700 mt-1">
                        {erosionMetrics.confidence}
                        {erosionMetrics.confidenceExact && (
                          <span className="text-[11px] font-semibold text-emerald-700/70 ml-1">({erosionMetrics.confidenceExact})</span>
                        )}
                      </span>
                      <span className="block text-[9px] text-stone-400 mt-1">Two-tailed normal probability</span>
                    </div>
                    <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm text-center">
                      <span className="block text-[9px] font-bold text-[#4a6b5d] uppercase tracking-wider">False-Positive Risk</span>
                      <span className="block text-xl font-bold text-amber-700 mt-1">
                        {erosionMetrics.falsePositive}
                        {erosionMetrics.falsePositiveExact && (
                          <span className="text-[11px] font-semibold text-amber-700/70 ml-1">({erosionMetrics.falsePositiveExact})</span>
                        )}
                      </span>
                      <span className="block text-[9px] text-stone-400 mt-1">Chance unchanged point looks changed</span>
                    </div>
                  </div>

                  {/* Dynamic Geomorphic Trade-Off Note */}
                  <div className={`border rounded-xl px-3.5 py-2 text-[11px] leading-snug shadow-sm transition-colors duration-200 ${erosionMetrics.tradeOffTone}`}>
                    <span className="font-bold uppercase tracking-wider text-[10px] mr-1.5">Geomorphic Trade-Off:</span>
                    <span>{erosionMetrics.tradeOff}</span>
                  </div>

                  {/* Static Dissertation Summary Strip */}
                  <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl px-3.5 py-2.5 text-[10px] text-[#4a6b5d] leading-relaxed text-center shadow-sm">
                    <span className="font-bold text-[#2a473d]">Dissertation Measured Total (Oct–May):</span> 210.53 m³ (approx. 216 m³ incl. Sept–Oct)
                    <span className="mx-1.5 text-[#2a473d]/30">|</span>
                    <span className="font-bold text-[#2a473d]">Peak Interval (Mar–Apr):</span> 59.37 m³
                    <span className="mx-1.5 text-[#2a473d]/30">|</span>
                    <span className="font-bold text-[#2a473d]">Zone B AOI:</span> 154 m × 8.2 m
                    <span className="mx-1.5 text-[#2a473d]/30">|</span>
                    <span className="font-bold text-[#2a473d]">Applied LoD:</span> ±0.07 m
                  </div>
                </div>

                {/* CloudCompare Telscombe Cliff Erosion Profile */}
                <div className="bg-[#fcfbf9] border border-[#2a473d]/15 rounded-xl overflow-hidden shadow-sm">
                  <div className="px-4 py-2.5 border-b border-[#2a473d]/10 flex items-center justify-between gap-2 bg-[#f5f2eb]/60">
                    <span className="text-xs font-bold text-[#2a473d]">
                      3D Point clouds of Telscombe Cliff Erosion Profile (Sept 2016 - May 2017).
                    </span>
                  </div>
                  <div className="p-2 bg-white">
                    <img
                      src="https://storage.googleapis.com/my-app-assets-legaldm/CloudCompare1CliffErosion.jpg"
                      alt="3D Point clouds of Telscombe Cliff Erosion Profile (Sept 2016 - May 2017)."
                      referrerPolicy="no-referrer"
                      className="w-full h-auto rounded-lg object-contain block"
                    />
                  </div>
                </div>

                {/* Lagged Linear Regression Factor Controls */}
                <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-[#2a473d]/5 pb-1.5">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-[#2a473d] flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-[#bda373]" />
                      Storm-Lag Regression Parameters (Sussex Thesis)
                    </h4>
                    <div className="flex gap-1">
                      {([0, 1, 2] as const).map((lag) => (
                        <button
                          key={lag}
                          onClick={() => setRegressionLag(lag)}
                          className={`px-2.5 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                            regressionLag === lag 
                              ? 'bg-[#2a473d] text-[#fcfbf9]' 
                              : 'bg-[#e6e3dd]/80 text-[#4a6b5d] hover:bg-[#e6e3dd]'
                          }`}
                        >
                          {lag === 0 ? "0-Month Lag" : lag === 1 ? "1-Month Lag" : "2-Month Lag"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-4 bg-stone-100 p-2.5 rounded-lg border border-[#2a473d]/5 text-center">
                      <span className="block text-[8px] text-stone-500 font-bold uppercase">Regression Coefficient</span>
                      <span className="block text-2xl font-bold text-[#2a473d] font-mono">R² = {statsMetrics.r2.toFixed(2)}</span>
                      <span className="block text-[9px] text-[#4a6b5d] font-bold mt-0.5">Correlation: {statsMetrics.correlation}</span>
                    </div>
                    <div className="sm:col-span-8 text-xs leading-relaxed text-[#1b2421]/80 italic">
                      "{statsMetrics.narrative}"
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ---------------- PROJECT 3: WAVE ENERGY REGRESSION AUTOMATION ---------------- */}
            {activeTab === "wave-energy-app" && (
              <div className="w-full flex flex-col gap-6">
                
                {/* IDE and Terminal Grid Layout */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                  
                  {/* Left Column: Python Code Pane (7 cols) */}
                  <div className="xl:col-span-7 bg-[#1e1e1e] border border-stone-800 rounded-xl overflow-hidden shadow-xl flex flex-col">
                    {/* Code Pane Header */}
                    <div className="bg-[#2d2d2d] px-4 py-2 flex items-center justify-between gap-2 border-b border-stone-800">
                      <div className="flex items-center gap-2 min-w-0">
                        <Terminal className="w-4 h-4 text-amber-500 shrink-0" />
                        <span className="text-xs font-mono text-stone-300 font-bold truncate">wave_energy_regressor.py</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href="/wave_energy_regressor.py"
                          download="wave_energy_regressor.py"
                          className="px-2.5 py-1.5 bg-stone-700 hover:bg-stone-600 text-stone-200 rounded-lg font-bold text-[11px] flex items-center gap-1 transition-all cursor-pointer"
                          title="Download full runnable Python script"
                        >
                          <Download className="w-3 h-3" />
                          <span className="hidden sm:inline">Full .py</span>
                        </a>
                        <button
                          onClick={runProject4Pipeline}
                          disabled={isProject4Running}
                          className={`px-4 py-1.5 bg-[#f59e0b] hover:bg-amber-600 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md disabled:bg-stone-700 disabled:text-stone-500`}
                        >
                          <Play className="w-3 h-3 fill-current" />
                          {isProject4Running ? "Running..." : "Run Script"}
                        </button>
                      </div>
                    </div>

                    {/* Python Code Display (Compact End-to-End Summary) */}
                    <div className="p-4 font-mono text-[10.5px] leading-relaxed text-stone-300 overflow-x-auto overflow-y-auto max-h-[340px]">
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">1</span>
                        <span className="whitespace-nowrap"><span className="text-sky-400">import</span> numpy <span className="text-sky-400">as</span> <span className="text-emerald-400">np</span>, pandas <span className="text-sky-400">as</span> <span className="text-emerald-400">pd</span></span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">2</span>
                        <span className="whitespace-nowrap"><span className="text-sky-400">from</span> scipy <span className="text-sky-400">import</span> <span className="text-emerald-400">stats</span></span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">3</span>
                        <span></span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">4</span>
                        <span className="text-stone-500 whitespace-nowrap"># 1. Align 30-min wave buoy (Hs) &amp; 15-min tide gauge (CD -&gt; ODN: -3.52 m)</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">5</span>
                        <span className="whitespace-nowrap">df = pd.merge_asof(</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">6</span>
                        <span className="whitespace-nowrap">&nbsp;&nbsp;&nbsp;&nbsp;waves.sort_values(<span className="text-emerald-300">&quot;Timestamp&quot;</span>), tide.sort_values(<span className="text-emerald-300">&quot;Timestamp&quot;</span>),</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">7</span>
                        <span className="whitespace-nowrap">&nbsp;&nbsp;&nbsp;&nbsp;on=<span className="text-emerald-300">&quot;Timestamp&quot;</span>, direction=<span className="text-emerald-300">&quot;nearest&quot;</span>, tolerance=pd.Timedelta(<span className="text-emerald-300">&quot;15min&quot;</span>),</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">8</span>
                        <span className="whitespace-nowrap">).dropna()</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">9</span>
                        <span></span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">10</span>
                        <span className="text-stone-500 whitespace-nowrap"># 2. Compute excess wave energy proxy above 3.2 m ODN (MJ/m2)</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">11</span>
                        <span className="whitespace-nowrap">k = <span className="text-amber-300">0.125</span> * <span className="text-amber-300">1020.0</span> * <span className="text-amber-300">9.81</span></span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">12</span>
                        <span className="whitespace-nowrap">wl_odn = (df[<span className="text-emerald-300">&quot;SeaLevel_CD_m&quot;</span>] - <span className="text-amber-300">3.52</span>) + df[<span className="text-emerald-300">&quot;Hs_m&quot;</span>]</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">13</span>
                        <span className="whitespace-nowrap">df[<span className="text-emerald-300">&quot;Omega_e_MJ&quot;</span>] = np.where(wl_odn &gt; <span className="text-amber-300">3.2</span>, k * (wl_odn**<span className="text-amber-300">2</span> - <span className="text-amber-300">3.2</span>**<span className="text-amber-300">2</span>) / <span className="text-amber-300">1e6</span>, <span className="text-amber-300">0.0</span>)</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">14</span>
                        <span></span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">15</span>
                        <span className="text-stone-500 whitespace-nowrap"># 3. Sum over the 8 UAV survey intervals &amp; run 1-period lagged regression</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">16</span>
                        <span className="whitespace-nowrap">monthly_E = aggregate_survey_intervals(df, SURVEY_INTERVALS)</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">17</span>
                        <span className="whitespace-nowrap">res = stats.linregress(monthly_E[:-<span className="text-amber-300">1</span>], erosion_m3[<span className="text-amber-300">1</span>:])</span>
                      </div>
                      <div className="flex">
                        <span className="text-stone-600 select-none text-right pr-4 w-8 border-r border-stone-800 mr-4 shrink-0">18</span>
                        <span className="text-emerald-400/80 whitespace-nowrap"># Output: Erosion(t+1) = 18.12 * Energy(t) + 3.82 | R2 = 0.6669 | p = 0.0250</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Console / DataFrame Preview Pane (5 cols) */}
                  <div className="xl:col-span-5 flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xl min-h-[350px]">
                    {/* Header Tabs */}
                    <div className="bg-stone-50 border-b border-stone-200 px-3 flex justify-between items-center h-10">
                      <div className="flex gap-1.5 h-full items-end">
                        <button
                          onClick={() => setProject4Tab("stdout")}
                          className={`px-3 py-1.5 text-xs font-bold border-t-2 transition-all cursor-pointer ${
                            project4Tab === "stdout"
                              ? 'border-[#2a473d] text-[#2a473d] bg-white'
                              : 'border-transparent text-stone-500 hover:text-stone-800'
                          }`}
                        >
                          Virtual Term (stdout)
                        </button>
                        <button
                          onClick={() => setProject4Tab("dataframe")}
                          className={`px-3 py-1.5 text-xs font-bold border-t-2 transition-all cursor-pointer ${
                            project4Tab === "dataframe"
                              ? 'border-[#2a473d] text-[#2a473d] bg-white'
                              : 'border-transparent text-stone-500 hover:text-stone-800'
                          }`}
                        >
                          DataFrame Preview
                        </button>
                      </div>
                      <span className="text-[8px] font-bold text-stone-400 tracking-wider uppercase bg-stone-100 px-2 py-0.5 rounded">v1.4.2</span>
                    </div>

                    {/* Tab 1: Virtual stdout terminal */}
                    {project4Tab === "stdout" && (
                      <div className="flex-1 bg-[#151515] p-4 font-mono text-[10px] text-green-400 flex flex-col justify-between overflow-y-auto max-h-[300px]">
                        <div className="space-y-1.5 text-left">
                          {project4ConsoleLogs.length === 0 ? (
                            <span className="text-stone-500 italic">Terminal ready. Click "Run Script" in the left code panel to execute the wave energy regression script.</span>
                          ) : (
                            project4ConsoleLogs.map((log, idx) => (
                              <div key={idx} className="leading-normal animate-fade-in whitespace-pre-wrap">
                                {log}
                              </div>
                            ))
                          )}
                        </div>
                        <div className="text-stone-600 text-[8px] text-right border-t border-stone-800 pt-2 mt-4 select-none">
                          PEP-8 Compliant Code | Data Credit: Sussex Dissertation
                        </div>
                      </div>
                    )}

                    {/* Tab 2: Pandas DataFrame Preview */}
                    {project4Tab === "dataframe" && (
                      <div className="flex-1 p-3 overflow-x-auto overflow-y-auto bg-stone-50 max-h-[300px]">
                        <table className="w-full text-left text-[9px] font-mono border-collapse bg-white border border-stone-200 rounded-lg">
                          <thead>
                            <tr className="bg-stone-100 text-[#2a473d] border-b border-stone-200 font-bold">
                              <th className="p-2">Timestamp</th>
                              <th className="p-1 text-center">Hs (m)</th>
                              <th className="p-1 text-center">Sl CD(m)</th>
                              <th className="p-1 text-center">Sl ODN(m)</th>
                              <th className="p-1 text-center">Tot Lvl(m)</th>
                              <th className="p-2 text-center">Exceed?</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-stone-100 hover:bg-stone-50">
                              <td className="p-2 text-stone-700 font-bold">07/09/16 10:30</td>
                              <td className="p-1 text-center text-stone-600">0.30</td>
                              <td className="p-1 text-center text-stone-600">2.572</td>
                              <td className="p-1 text-center text-stone-600">-0.948</td>
                              <td className="p-1 text-center text-stone-600">-0.648</td>
                              <td className="p-2 text-center"><span className="text-stone-400 font-bold">False</span></td>
                            </tr>
                            <tr className="border-b border-stone-100 hover:bg-stone-50">
                              <td className="p-2 text-stone-700 font-bold">07/09/16 11:00</td>
                              <td className="p-1 text-center text-stone-600">0.34</td>
                              <td className="p-1 text-center text-stone-600">3.061</td>
                              <td className="p-1 text-center text-stone-600">-0.459</td>
                              <td className="p-1 text-center text-stone-600">-0.119</td>
                              <td className="p-2 text-center"><span className="text-stone-400 font-bold">False</span></td>
                            </tr>
                            <tr className="border-b border-stone-100 hover:bg-red-50/50 bg-red-50/20">
                              <td className="p-2 text-red-800 font-bold">12/11/16 15:00</td>
                              <td className="p-1 text-center text-red-700 font-bold">2.85</td>
                              <td className="p-1 text-center text-red-700">6.700</td>
                              <td className="p-1 text-center text-red-700">3.180</td>
                              <td className="p-1 text-center text-red-700 font-bold">6.030</td>
                              <td className="p-2 text-center"><span className="text-red-600 font-extrabold bg-red-100 px-1.5 py-0.5 rounded text-[8px]">True</span></td>
                            </tr>
                            <tr className="border-b border-stone-100 hover:bg-red-50/50 bg-red-50/20">
                              <td className="p-2 text-red-800 font-bold">12/11/16 15:30</td>
                              <td className="p-1 text-center text-red-700 font-bold">2.55</td>
                              <td className="p-1 text-center text-red-700">6.520</td>
                              <td className="p-1 text-center text-red-700">3.000</td>
                              <td className="p-1 text-center text-red-700 font-bold">5.550</td>
                              <td className="p-2 text-center"><span className="text-red-600 font-extrabold bg-red-100 px-1.5 py-0.5 rounded text-[8px]">True</span></td>
                            </tr>
                            <tr className="border-b border-stone-100 hover:bg-stone-50">
                              <td className="p-2 text-stone-700 font-bold">15/04/17 12:00</td>
                              <td className="p-1 text-center text-stone-600">0.45</td>
                              <td className="p-1 text-center text-stone-600">3.220</td>
                              <td className="p-1 text-center text-stone-600">-0.300</td>
                              <td className="p-1 text-center text-stone-600">0.150</td>
                              <td className="p-2 text-center"><span className="text-stone-400 font-bold">False</span></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                  </div>

                </div>

                {/* Workflow Optimization Impact Summary Footer */}
                <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm flex flex-col gap-2.5">
                  <span className="text-xs text-[#2a473d] font-extrabold uppercase tracking-wide border-b border-[#2a473d]/5 pb-1">Automation Efficiency Ledger (University of Sussex)</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#4a6b5d] font-bold">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Pipeline Benchmark: Deterministic nearest-neighbour join (±15 min tolerance) aligning 30-min Seaford wave records with 15-min Newhaven tide records across 253 days (Sept 2016 – May 2017)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Formula Check: Matched dissertation Excel outputs exactly (Slope = 18.12, Intercept = 3.82, R² = 0.6669, p = 0.0250, 1-period lag).</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ---------------- PROJECT 4: ENERGY ANALYTICS & MULTIVARIATE PREDICTOR ---------------- */}
            {activeTab === "energy-analytics" && (
              <div className="w-full flex flex-col gap-6">
                
                {/* Environmental Input Control Board */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Wave Energy Input */}
                  <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="text-xs font-bold text-[#2a473d] uppercase tracking-wide flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-[#bda373] shrink-0" />
                          <span>Antecedent Wave Energy <span className="whitespace-nowrap">(&Omega;<sub>e</sub>)</span></span>
                        </label>
                        <span className="text-xs font-mono font-bold text-[#2a473d] bg-[#2a473d]/5 px-2 py-0.5 rounded">
                          {waveEnergyInput.toFixed(2)} MJ/m²
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="0.5"
                        max="3.0"
                        step="0.05"
                        value={waveEnergyInput}
                        onChange={(e) => setWaveEnergyInput(parseFloat(e.target.value))}
                        className="w-full h-1.5 bg-[#e6e3dd] rounded-lg appearance-none cursor-pointer accent-[#2a473d]"
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-stone-400 font-bold mt-2">
                      <span>0.50 (Low)</span>
                      <span>1.50 (Typical Winter)</span>
                      <span>2.55 (2016/17 Peak)</span>
                      <span>3.00</span>
                    </div>
                  </div>

                  {/* Rainfall Sensitivity Context Note */}
                  <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-4 shadow-sm flex flex-col justify-between gap-2">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-xs font-bold text-[#2a473d] uppercase tracking-wide flex items-center gap-1.5">
                        <Wind className="w-3.5 h-3.5 text-[#bda373]" />
                        Poverty Bottom Rainfall (Context)
                      </span>
                      <span className="text-[10px] font-mono font-bold text-stone-600 bg-stone-100 px-2 py-0.5 rounded whitespace-nowrap">
                        15 – 94 mm / interval
                      </span>
                    </div>
                    <div className="text-[10px] leading-snug text-stone-600 bg-stone-100/80 border border-stone-200 rounded-lg px-2.5 py-1.5">
                      <span className="font-bold text-[#2a473d]">Exploratory test only</span> — rainfall excluded from operational forecast due to non-significance on n = 7 (Adj R² +0.15%, p = 0.37).
                    </div>
                  </div>

                </div>

                {/* Real-time Predictive Yield Outcome Banner */}
                <div className="bg-[#fcfbf9] border border-[#2a473d]/10 rounded-xl p-5 shadow-sm flex flex-col gap-5">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-left space-y-1.5 flex-1">
                      <span className="text-[9px] font-bold text-[#4a6b5d] uppercase tracking-wider block">Real-time Geomorphic Failure Forecast</span>
                      <h4 className="text-sm font-display font-bold text-[#1b2421]">Wave-Only 1-Period Lag Forecasting Equation</h4>
                      <p className="text-xs text-stone-500 leading-normal">
                        Calibrated 1-period lag regression of <strong>Cliff-Toe Excess Wave Energy (t)</strong> (<span className="font-mono text-[#2a473d] font-semibold">Erosion(t+1) = 18.12 × Energy(t) + 3.82</span>), forecasting 3D volumetric cliff retreat in the <strong>following survey interval (t+1)</strong>.
                      </p>
                      <div className={`text-[10px] font-bold px-3 py-2 rounded-lg border mt-2 ${waveForecastMetrics.statusColor}`}>
                        <span className="block uppercase tracking-wider font-extrabold mb-0.5">{waveForecastMetrics.statusTitle}</span>
                        <span className="font-medium leading-relaxed">{waveForecastMetrics.statusMessage}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 shrink-0 text-center items-stretch">
                      <div className="bg-[#2a473d] px-4 py-3 rounded-xl border border-[#bda373]/25 min-w-[144px] shadow-md flex flex-col justify-center">
                        <span className="block text-[8px] text-[#bda373] font-bold uppercase tracking-wider">Predicted Erosion (t+1)</span>
                        <span className="block text-2xl sm:text-3xl font-extrabold text-white font-mono mt-0.5">{waveForecastMetrics.predicted}</span>
                        <span className="block text-[8px] text-[#bda373] font-bold mt-0.5">m³ (Wave-Only 1-Period Lag)</span>
                      </div>
                      <div className="bg-[#2a473d]/5 px-4 py-3 rounded-xl border border-[#2a473d]/10 min-w-[144px] flex flex-col justify-center">
                        <span className="block text-[8px] text-stone-500 font-bold uppercase tracking-wider">Expected Range (± MAE)</span>
                        <span className="block text-base sm:text-lg font-extrabold text-[#2a473d] font-mono mt-1">{waveForecastMetrics.rangeLow} – {waveForecastMetrics.rangeHigh}</span>
                        <span className="block text-[8px] text-stone-500 font-semibold mt-0.5">m³ (±5.90 m³ MAE)</span>
                      </div>
                    </div>
                  </div>

                  {/* Study Area & Sensor Locations Map */}
                  <div className="border-t border-[#2a473d]/10 pt-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-[#2a473d] uppercase tracking-wider flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#bda373]" />
                        Study Area &amp; Hydrodynamic Monitoring Network
                      </span>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold text-[#1b2421]/75">
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-xs border-2 border-red-600 bg-red-500/15" />
                          Study Area (Telscombe Cliffs)
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500" />
                          Seaford Sea Buoy
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-amber-600/40" />
                          Newhaven Tidal Gauge
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-cyan-600/40" />
                          Poverty Bottom Rainfall Gauge
                        </span>
                      </div>
                    </div>

                    <div className="rounded-lg overflow-hidden border border-[#2a473d]/15 bg-[#1b2421]/5">
                      <img
                        src="https://storage.googleapis.com/my-app-assets-legaldm/WaveEnergyMap3.png"
                        alt="Satellite map showing Telscombe Cliffs study area in red, Seaford Sea Buoy, Newhaven Tidal Gauge, and Poverty Bottom Rainfall Gauge"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* Statistical Graph Switcher */}
                <div className="bg-white border border-[#2a473d]/10 rounded-xl overflow-hidden shadow-sm">
                  
                  {/* Graph Headers / Tabs */}
                  <div className="bg-stone-50 border-b border-stone-200 px-3 flex justify-between items-center h-11">
                    <div className="flex gap-1.5 h-full items-end">
                      <button
                        onClick={() => setEnergyModelTab("lag-comparison")}
                        className={`px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                          energyModelTab === "lag-comparison"
                            ? 'border-[#2a473d] text-[#2a473d] bg-white font-extrabold'
                            : 'border-transparent text-stone-500 hover:text-stone-800'
                        }`}
                      >
                        Lag Comparison (R²)
                      </button>
                      <button
                        onClick={() => setEnergyModelTab("multivariate")}
                        className={`px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                          energyModelTab === "multivariate"
                            ? 'border-[#2a473d] text-[#2a473d] bg-white font-extrabold'
                            : 'border-transparent text-stone-500 hover:text-stone-800'
                        }`}
                      >
                        Rainfall Sensitivity (Multiple R²)
                      </button>
                      <button
                        onClick={() => setEnergyModelTab("prediction-curve")}
                        className={`px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                          energyModelTab === "prediction-curve"
                            ? 'border-[#2a473d] text-[#2a473d] bg-white font-extrabold'
                            : 'border-transparent text-stone-500 hover:text-stone-800'
                        }`}
                      >
                        Interactive Fit Curve
                      </button>
                    </div>
                    <span className="text-[8px] font-bold text-[#2a473d] tracking-wider uppercase bg-[#2a473d]/5 px-2 py-0.5 rounded">
                      Model Error (MAE): &plusmn;5.90 m³
                    </span>
                  </div>

                  {/* Tab 1: Lag Comparison SVG Chart */}
                  {energyModelTab === "lag-comparison" && (
                    <div className="p-5 flex flex-col md:flex-row items-center gap-6 bg-white">
                      <div className="w-full md:w-2/3 h-48 flex items-end justify-around border-b border-stone-300 pb-2 relative">
                        {/* Horizontal guidelines */}
                        <div className="absolute left-0 right-0 border-t border-stone-100 top-0 h-0" />
                        <div className="absolute left-0 right-0 border-t border-stone-100 top-[25%] h-0" />
                        <div className="absolute left-0 right-0 border-t border-stone-100 top-[50%] h-0" />
                        <div className="absolute left-0 right-0 border-t border-stone-100 top-[75%] h-0" />

                        {/* Bar 1: No Lag */}
                        <div className="flex flex-col items-center w-24 group relative h-full justify-end">
                          <span className="text-[10px] font-mono font-bold text-stone-500 mb-1">1.17%</span>
                          <div className="w-12 bg-stone-300 rounded-t-md transition-all duration-300 group-hover:opacity-80" style={{ height: "2%" }} />
                          <span className="text-[9px] font-bold text-stone-500 mt-2">Same-Period</span>
                        </div>

                        {/* Bar 2: 1-Period Lag */}
                        <div className="flex flex-col items-center w-24 group relative h-full justify-end">
                          <span className="text-[10px] font-mono font-extrabold text-[#2a473d] mb-1">66.69%</span>
                          <div className="w-12 bg-[#2a473d] border-2 border-[#bda373] rounded-t-md transition-all duration-300 group-hover:opacity-80 shadow-md" style={{ height: "67%" }} />
                          <span className="text-[9px] font-extrabold text-[#2a473d] mt-2">1-Period Lag</span>
                        </div>

                        {/* Bar 3: 2-Period Lag */}
                        <div className="flex flex-col items-center w-28 group relative h-full justify-end text-center">
                          <span className="text-[10px] font-mono font-bold text-stone-500 leading-tight mb-1">
                            17.18%
                            <span className="block text-[8px] font-normal text-stone-400">(negative, r = −0.41)</span>
                          </span>
                          <div className="w-12 bg-stone-400 rounded-t-md transition-all duration-300 group-hover:opacity-80" style={{ height: "17%" }} />
                          <span className="text-[9px] font-bold text-stone-500 mt-2">2-Period Lag</span>
                        </div>
                      </div>

                      <div className="w-full md:w-1/3 text-left space-y-2 text-xs text-stone-700 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-100">
                        <span className="block font-bold text-[#2a473d] uppercase tracking-wider text-[9px]">Delayed Geomorphic Trigger</span>
                        <p>
                          The <strong>1-period lag (R² = 66.69%, p = 0.025, n = 7)</strong> strongly outperforms both same-period (1.17%) and 2-period lag (17.18%, negative correlation r = −0.41, n = 6). This supports a delayed geomorphic response across consecutive 18–43 day survey intervals rather than instantaneous collapse.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Tab 2: Multivariate Sensitivity Check SVG Chart */}
                  {energyModelTab === "multivariate" && (
                    <div className="p-5 flex flex-col md:flex-row items-center gap-6 bg-white">
                      <div className="w-full md:w-2/3 h-48 flex items-end justify-around border-b border-stone-300 pb-2 relative">
                        {/* Horizontal guidelines */}
                        <div className="absolute left-0 right-0 border-t border-stone-100 top-[25%] h-0" />
                        <div className="absolute left-0 right-0 border-t border-stone-100 top-[50%] h-0" />
                        <div className="absolute left-0 right-0 border-t border-stone-100 top-[75%] h-0" />

                        {/* Bar 1: Wave Only (Selected) */}
                        <div className="flex flex-col items-center w-28 group relative h-full justify-end text-center">
                          <span className="text-[10px] font-mono font-extrabold text-[#2a473d] leading-tight mb-1">
                            66.69%
                            <span className="block text-[8px] font-semibold text-emerald-700">Adj R² 60.03%</span>
                          </span>
                          <div className="w-14 bg-[#2a473d] border-2 border-[#bda373] rounded-t-md transition-all duration-300 group-hover:opacity-80 shadow-md" style={{ height: "66.7%" }} />
                          <span className="text-[9px] font-extrabold text-[#2a473d] mt-2">Wave Only (Selected)</span>
                        </div>

                        {/* Bar 2: Rainfall Only */}
                        <div className="flex flex-col items-center w-24 group relative h-full justify-end text-center">
                          <span className="text-[10px] font-mono font-bold text-stone-500 mb-1">0.06%</span>
                          <div className="w-14 bg-stone-300 rounded-t-md transition-all duration-300 group-hover:opacity-80" style={{ height: "1%" }} />
                          <span className="text-[9px] font-bold text-stone-500 mt-2">Rainfall Only</span>
                        </div>

                        {/* Bar 3: Combined Exploratory */}
                        <div className="flex flex-col items-center w-28 group relative h-full justify-end text-center">
                          <span className="text-[10px] font-mono font-bold text-stone-600 leading-tight mb-1">
                            73.45%
                            <span className="block text-[8px] font-normal text-stone-400">Adj R² 60.18% (p=0.37)</span>
                          </span>
                          <div className="w-14 bg-stone-400/80 border border-dashed border-stone-500 rounded-t-md transition-all duration-300 group-hover:opacity-80" style={{ height: "73.5%" }} />
                          <span className="text-[9px] font-bold text-stone-500 mt-2">Combined (Exploratory)</span>
                        </div>
                      </div>

                      <div className="w-full md:w-1/3 text-left space-y-2 text-xs text-stone-700 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-100">
                        <span className="block font-bold text-[#2a473d] uppercase tracking-wider text-[9px]">Rainfall Sensitivity Check</span>
                        <p>
                          Rainfall alone shows virtually no 1-period lag relationship (<strong>R² = 0.06%</strong>). Adding rainfall to wave energy lifts unadjusted R² by +6.76% (to 73.45%), but <strong>Adjusted R² changes by only +0.15% (60.03% → 60.18%, partial p = 0.37)</strong> on n = 7 intervals. Because the partial effect is not statistically significant (and is skewed by one wet, moderate-erosion winter interval), wave energy alone is retained pending multi-year rainfall data.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Tab 3: Interactive Fit Curve */}
                  {energyModelTab === "prediction-curve" && (
                    <div className="p-5 flex flex-col md:flex-row items-center gap-6 bg-white">
                      <div className="w-full md:w-2/3 h-48 border-b border-l border-stone-300 relative px-4 pb-2">
                        {/* Legend */}
                        <div className="absolute top-2 right-2 text-[8px] font-mono text-stone-500 font-bold bg-stone-100 p-1.5 rounded flex flex-col gap-1 z-10">
                          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-[#2a473d] inline-block rounded-full"></span>Observed Intervals (n = 7)</span>
                          <span className="flex items-center gap-1"><span className="w-3.5 h-0.5 bg-stone-400 border-t border-dashed inline-block"></span>18.12 × Energy + 3.82</span>
                          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#bda373] inline-block rounded-full border border-white shadow-sm"></span>Slider Forecast Marker</span>
                        </div>

                        {/* Y Axis Guide labels */}
                        <div className="absolute left-1 top-1 text-[8px] font-mono text-stone-400">70 m³</div>
                        <div className="absolute left-1 bottom-1 text-[8px] font-mono text-stone-400">0 m³</div>

                        {/* SVG Regression Line */}
                        <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                          {/* Exact 1-Period Lag Regression Line: y = 18.12x + 3.82 */}
                          {/* x=0.50 -> y=12.88 (x1=16.67%, y1=81.60%); x=3.00 -> y=58.18 (x2=100%, y2=16.89%) */}
                          <line 
                            x1="16.67%" 
                            y1="81.6%" 
                            x2="100%" 
                            y2="16.89%" 
                            className="stroke-stone-400 stroke-2"
                            style={{ strokeDasharray: "4,4" }}
                          />

                          {/* Render observed 7 lagged survey intervals from dissertation */}
                          {[
                            { x: 0.75, y: 19.31 },
                            { x: 0.90, y: 20.33 },
                            { x: 2.55, y: 42.64 },
                            { x: 1.84, y: 28.28 },
                            { x: 1.09, y: 23.93 },
                            { x: 2.07, y: 59.37 },
                            { x: 0.94, y: 16.67 }
                          ].map((pt, idx) => {
                            const posX = `${(pt.x / 3.0) * 100}%`;
                            const posY = `${100 - (pt.y / 70) * 100}%`;
                            return (
                              <circle 
                                key={idx} 
                                cx={posX} 
                                cy={posY} 
                                r="4" 
                                className="fill-[#2a473d] stroke-[#fcfbf9] stroke-1 hover:r-6 transition-all" 
                              >
                                <title>{`Observed: Energy ${pt.x} MJ/m², Erosion ${pt.y} m³`}</title>
                              </circle>
                            );
                          })}

                          {/* Interactive User Marker (aligned exactly to 18.12 * x + 3.82) */}
                          {(() => {
                            const calculatedY = waveForecastMetrics.predictedValue;
                            const posX = `${(waveEnergyInput / 3.0) * 100}%`;
                            const posY = `${100 - (calculatedY / 70) * 100}%`;
                            return (
                              <g key="interactive-marker">
                                <circle cx={posX} cy={posY} r="5.5" className="fill-[#bda373] stroke-white stroke-2">
                                  <title>{`Forecast: ${waveEnergyInput.toFixed(2)} MJ/m² → ${waveForecastMetrics.predicted} m³`}</title>
                                </circle>
                              </g>
                            );
                          })()}
                        </svg>
                      </div>

                      <div className="w-full md:w-1/3 text-left space-y-2 text-xs text-stone-700 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-100">
                        <span className="block font-bold text-[#2a473d] uppercase tracking-wider text-[9px]">Regression Visualization</span>
                        <p>
                          The plotted points represent the 7 lagged survey intervals from my dissertation (Oct 2016 – May 2017) against the verified 1-period lag line (<strong>18.12 × Energy + 3.82; MAE = 5.90 m³</strong>).
                        </p>
                      </div>
                    </div>
                  )}

                </div>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* ==================== ZOOM TO DETAILED SPATIAL ANALYSIS OVERLAY (FRAMER MOTION) ==================== */}
      <AnimatePresence>
        {zoomedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1b2421]/80 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
          >
            <motion.div 
              layoutId={`zoom-${zoomedProject}`}
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-[#fcfbf9] border border-[#2a473d]/20 w-full max-w-6xl h-[90vh] sm:h-[85vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              
              {/* Overlay Header */}
              <div className="bg-[#2a473d] text-[#fcfbf9] px-6 py-4 flex items-center justify-between border-b border-[#2a473d]/15">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-[#bda373]" />
                  <div>
                    <h3 className="text-md sm:text-lg font-display font-bold">
                      {zoomedProject === "commercial-app" && "Detailed Environmental Due Diligence Inspection: Illustrative Parcel TR2060 6346 (OS Sheet TR26SW)"}
                      {zoomedProject === "technical-app" && "Volumetric Erosion Ledger — Telscombe Cliffs Zone B (AOI: 154 m × 8.2 m)"}
                      {zoomedProject === "wave-energy-app" && "Hydrodynamic Wave Energy Proxy & Lagged Regression Ledger — Telscombe Cliffs"}
                      {zoomedProject === "energy-analytics" && "Lagged Erosion Prediction & Model Selection Ledger — Telscombe Cliffs"}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-stone-300 font-mono">
                      {zoomedProject === "commercial-app" && "Target Grid CRS: British National Grid (EPSG:27700) | Buffer Clearance: Statutory"}
                      {zoomedProject === "technical-app" && "Assumed Survey Error: 0.05 m | Uniform LoD: ±0.07 m (1-sigma, approx. 68% confidence)"}
                      {zoomedProject === "wave-energy-app" && "Seaford Wave Buoy (30-min) & Newhaven Tide Gauge (15-min) | Unified Sept 2016 – May 2017 (253 days) | Threshold: > 3.2 m ODN"}
                      {zoomedProject === "energy-analytics" && "Selected Wave-Only Model: R² = 66.69% (p = 0.025) | Adjusted R² = 60.03% | MAE = 5.90 m³"}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setZoomedProject(null)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#fcfbf9] transition-all cursor-pointer"
                  title="Close Detail"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Overlay Workspace (2-Column Dense Dashboard) */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-stone-50 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
                
                {/* COLUMN 1: Visual Chart & Parameter Regulators (7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  
                  {zoomedProject === "commercial-app" && (
                    <div className="flex flex-col gap-5 bg-white border border-[#2a473d]/10 rounded-xl p-5 shadow-sm">
                      <div className="flex items-center justify-between border-b border-[#2a473d]/5 pb-2">
                        <span className="font-bold text-xs text-[#2a473d] uppercase tracking-wider flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-[#bda373]" />
                          Interactive Spatial Join Coordinates (Grid Ref Coordinates)
                        </span>
                        <span className="text-[10px] bg-red-100 text-red-800 font-extrabold px-2 py-0.5 rounded">
                          Zone A RED FLAG CHECKPOINT
                        </span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-[10px] font-mono border-collapse">
                          <thead>
                            <tr className="bg-stone-100 text-[#2a473d] border-b border-[#2a473d]/10">
                              <th className="p-2">Vertex ID</th>
                              <th className="p-2">Easting (m)</th>
                              <th className="p-2">Northing (m)</th>
                              <th className="p-2">Z-Elevation (m)</th>
                              <th className="p-2">Clearance Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-stone-100">
                              <td className="p-2 font-bold">V-27700-1a</td>
                              <td className="p-2 text-stone-600">620,571.46</td>
                              <td className="p-2 text-stone-600">160,492.12</td>
                              <td className="p-2 text-stone-600">4.12m</td>
                              <td className="p-2 text-red-600 font-bold">Fluvial Hazard</td>
                            </tr>
                            <tr className="border-b border-stone-100">
                              <td className="p-2 font-bold">V-27700-2a</td>
                              <td className="p-2 text-stone-600">620,667.89</td>
                              <td className="p-2 text-stone-600">160,523.67</td>
                              <td className="p-2 text-stone-600">3.85m</td>
                              <td className="p-2 text-red-600 font-bold">Fluvial Hazard</td>
                            </tr>
                            <tr className="border-b border-stone-100">
                              <td className="p-2 font-bold">V-27700-3a</td>
                              <td className="p-2 text-stone-600">620,704.10</td>
                              <td className="p-2 text-stone-600">160,449.33</td>
                              <td className="p-2 text-stone-600">4.92m</td>
                              <td className="p-2 text-emerald-600 font-bold">SSSI Clear</td>
                            </tr>
                            <tr>
                              <td className="p-2 font-bold">V-27700-4a</td>
                              <td className="p-2 text-stone-600">620,602.12</td>
                              <td className="p-2 text-stone-600">160,400.95</td>
                              <td className="p-2 text-stone-600">5.15m</td>
                              <td className="p-2 text-emerald-600 font-bold">SSSI Clear</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 leading-relaxed">
                        <span className="block font-bold mb-1">Statutory Consultation &amp; Ecological Screening Note:</span>
                        Because Plot A encroaches directly into the Stodmarsh SSSI boundary, it is treated as development within a &quot;sensitive area&quot; under Regulation 2(1) of the Town and Country Planning (Environmental Impact Assessment) Regulations 2017 (requiring formal EIA screening for Schedule 2 development regardless of site size thresholds). Statutory consultation with Natural England is triggered under Schedule 4(w) of the DMPO 2015 and Section 28I of the Wildlife and Countryside Act 1981 (as amended), with direct works potentially requiring consent under Section 28E and subject to Section 28P offence provisions, alongside a strong policy presumption against permission under NPPF Policy N6. Because Stodmarsh is also an SPA, SAC, and Ramsar site, Regulation 63 of the Conservation of Habitats and Species Regulations 2017 requires an Appropriate Assessment; permission cannot lawfully be granted unless adverse effects on site integrity are ruled out (or strict derogation tests / an applicable Environmental Delivery Plan are satisfied). Separate Environment Agency consultation and a site-specific FRA apply to the Flood Zone 3 overlap.
                      </div>
                    </div>
                  )}

                  {zoomedProject === "technical-app" && (
                    <div className="flex flex-col gap-5 bg-white border border-[#2a473d]/10 rounded-xl p-5 shadow-sm">
                      <div className="flex items-center justify-between border-b border-[#2a473d]/5 pb-2">
                        <span className="font-bold text-xs text-[#2a473d] uppercase tracking-wider flex items-center gap-1.5">
                          <Activity className="w-4 h-4 text-[#bda373]" />
                          DEM of Difference (DoD) Thresholding Concept
                        </span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded">
                          ±0.07 m LoD Applied
                        </span>
                      </div>

                      <div className="h-48 bg-stone-50 border border-stone-200 rounded-xl flex flex-col justify-between p-3.5 relative overflow-hidden">
                        {/* Chart Header & Legend */}
                        <div className="flex flex-wrap items-center justify-between gap-1 text-[8.5px] font-mono font-bold text-stone-500 z-10">
                          <span>Conceptual DoD Elevation-Change Distribution (Illustrative)</span>
                          <span className="text-[8px] font-sans font-semibold text-stone-500">
                            <span className="text-red-700">Erosion (&lt; −0.07 m)</span> · <span className="text-emerald-700">Deposition (&gt; +0.07 m, excluded from erosion totals)</span>
                          </span>
                        </div>

                        {/* Bar Distribution tapering outward from smallest-change bins */}
                        <div className="flex-1 flex items-end justify-between gap-1 pt-3">
                          {/* Erosion (Cut) distribution — smallest changes tallest, tapering outward */}
                          <div className="w-[10.5%] bg-red-400/40 border-t border-red-500 h-[25%] rounded-t-sm relative flex items-end justify-center">
                            <span className="text-[8px] font-mono text-red-900 mb-1 font-bold whitespace-nowrap">-1.0 m</span>
                          </div>
                          <div className="w-[10.5%] bg-red-400/60 border-t border-red-500 h-[55%] rounded-t-sm relative flex items-end justify-center">
                            <span className="text-[8px] font-mono text-red-900 mb-1 font-bold whitespace-nowrap">-0.5 m</span>
                          </div>
                          <div className="w-[11%] bg-red-500/80 border-t border-red-600 h-[85%] rounded-t-sm relative flex items-end justify-center">
                            <span className="text-[8px] font-mono text-white mb-1 font-bold whitespace-nowrap">-0.15 m</span>
                          </div>

                          {/* NOISE ZONE (Stable / Masked Noise — lowercase m per SI convention) */}
                          <div className="w-[30%] bg-amber-400/20 h-full border-x border-dashed border-amber-400/50 relative flex flex-col items-center justify-center px-1 text-center">
                            <span className="text-[8.5px] font-mono text-amber-800 font-bold uppercase tracking-wider leading-tight">
                              Stable / Masked Noise
                            </span>
                            <span className="text-[9px] font-mono text-amber-900 font-bold mt-0.5">
                              (±{lodThreshold.toFixed(2)} m)
                            </span>
                          </div>

                          {/* Deposition (Fill) distribution — smallest changes tallest, tapering outward (excluded from totals) */}
                          <div className="w-[11%] bg-emerald-500/70 border-t border-emerald-600 h-[40%] rounded-t-sm relative flex items-end justify-center">
                            <span className="text-[8px] font-mono text-emerald-950 mb-1 font-bold whitespace-nowrap">+0.15 m</span>
                          </div>
                          <div className="w-[10.5%] bg-emerald-500/55 border-t border-emerald-600 h-[24%] rounded-t-sm relative flex items-end justify-center">
                            <span className="text-[8px] font-mono text-emerald-900 mb-1 font-bold whitespace-nowrap">+0.5 m</span>
                          </div>
                          <div className="w-[10.5%] bg-emerald-500/40 border-t border-emerald-600 h-[13%] rounded-t-sm relative flex items-end justify-center">
                            <span className="text-[8px] font-mono text-emerald-900 mb-1 font-bold whitespace-nowrap">+1.0 m</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-stone-100 rounded-lg p-3.5 border border-stone-200">
                        <span className="block text-[10px] font-bold text-[#2a473d] uppercase tracking-wider mb-1">
                          Statistical Propagated Error Equation (University of Sussex):
                        </span>
                        <div className="font-mono text-xs text-stone-700 bg-white p-2 rounded border border-stone-200/50 text-center select-all">
                          &sigma;_DoD = &radic;(0.05&sup2; + 0.05&sup2;) = 0.0707 m (1-sigma Uniform LoD: &plusmn;0.07 m; 95% CI = &plusmn;0.14 m)
                        </div>
                        <span className="block text-[9.5px] text-stone-600 mt-1.5 leading-relaxed">
                          Applying the dissertation&apos;s 1-sigma uniform LoD threshold (&plusmn;0.07 m, approx. 68% confidence) filters out minor photogrammetric noise to isolate cliff-face retreat, while masking to the Zone B cliff-toe AOI excludes mobile beach sediment and talus deposits. (A stricter 95% confidence interval at Z = 1.96 would require &plusmn;0.14 m.)
                        </span>
                      </div>
                    </div>
                  )}

                  {zoomedProject === "wave-energy-app" && (
                    <div className="flex flex-col gap-5 bg-white border border-[#2a473d]/10 rounded-xl p-5 shadow-sm">
                      <div className="flex items-center justify-between border-b border-[#2a473d]/5 pb-2">
                        <span className="font-bold text-xs text-[#2a473d] uppercase tracking-wider flex items-center gap-1.5">
                          <TrendingUp className="w-4 h-4 text-[#bda373]" />
                          Storm Excess Wave Energy vs. Volumetric Cliff Erosion (Sept 2016 – May 2017)
                        </span>
                        <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-2 py-0.5 rounded">
                          Dissertation Fig. 14 Dual-Axis Data
                        </span>
                      </div>

                      {/* Styled dual bar chart to represent wave energy and cliff erosion */}
                      <div className="space-y-4">
                        <div className="bg-stone-50 p-4 border border-stone-200 rounded-xl">
                          <div className="h-48 flex items-end justify-between gap-2 pt-6 relative border-b border-stone-300">
                            <div className="absolute top-0 left-0 right-0 flex justify-between text-[8px] font-mono text-stone-400">
                              <span>3.0 MJ/m² Wave Energy (Left)</span>
                              <span>70 m³ Erosion Vol (Right)</span>
                            </div>
                            
                            {[
                              { label: "Sept-Oct", wave: 0.75, erosion: 5.4 },
                              { label: "Oct-Nov", wave: 0.90, erosion: 19.31 },
                              { label: "Nov-Dec", wave: 2.55, erosion: 20.33 },
                              { label: "Dec-Jan", wave: 1.84, erosion: 42.64 },
                              { label: "Jan-Feb", wave: 1.09, erosion: 28.28 },
                              { label: "Feb-Mar", wave: 2.07, erosion: 23.93 },
                              { label: "Mar-Apr", wave: 0.94, erosion: 59.37 },
                              { label: "Apr-May", wave: 0.50, erosion: 16.67 }
                            ].map((d, i) => {
                              const wavePercent = (d.wave / 3.0) * 100;
                              const erosionPercent = (d.erosion / 70) * 100;
                              return (
                                <div key={i} className="flex-1 flex flex-col items-center h-full group relative">
                                  <div className="w-full flex justify-center items-end gap-1 h-full pb-1">
                                    {/* Wave Energy Bar (Blue) */}
                                    <div 
                                      className="w-2.5 sm:w-3.5 bg-blue-500 rounded-t-sm transition-all duration-300 relative group-hover:opacity-80" 
                                      style={{ height: `${wavePercent}%` }}
                                      title={`Wave Energy: ${d.wave} MJ/m²`}
                                    />
                                    {/* Erosion Volume Bar (Red) */}
                                    <div 
                                      className="w-2.5 sm:w-3.5 bg-red-500 rounded-t-sm transition-all duration-300 relative group-hover:opacity-80" 
                                      style={{ height: `${erosionPercent}%` }}
                                      title={`Erosion Vol: ${d.erosion} m³`}
                                    />
                                  </div>
                                  <span className="text-[8px] font-mono text-stone-500 rotate-45 origin-top-left mt-1 text-center whitespace-nowrap">{d.label}</span>
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex justify-center gap-6 mt-8 text-[9px] font-bold">
                            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-blue-500 rounded-sm inline-block"></span>Monthly Excess Wave Energy (MJ/m²)</span>
                            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-500 rounded-sm inline-block"></span>Cliff Erosion Volume (m³)</span>
                          </div>
                        </div>

                        <div className="bg-[#2a473d]/5 rounded-lg p-3.5 border border-[#2a473d]/10">
                          <span className="block text-[10px] font-bold text-[#2a473d] uppercase tracking-wider mb-1">
                            Delayed Geomorphic Response Note:
                          </span>
                          <p className="text-[10px] text-stone-700 leading-normal">
                            Peak excess wave energy occurred in <strong>Nov–Dec (2.55 MJ/m²)</strong>, followed by elevated <strong>Dec–Jan erosion (42.64 m³)</strong>. Peak erosion occurred in <strong>Mar–Apr (59.37 m³)</strong> despite modest same-interval energy (0.94 MJ/m²), directly preceded by high <strong>Feb–Mar energy (2.07 MJ/m²)</strong>. This supports the hypothesis of a delayed geomorphic response rather than instantaneous collapse.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {zoomedProject === "energy-analytics" && (
                    <div className="flex flex-col gap-5 bg-white border border-[#2a473d]/10 rounded-xl p-5 shadow-sm">
                      <div className="flex items-center justify-between border-b border-[#2a473d]/5 pb-2">
                        <span className="font-bold text-xs text-[#2a473d] uppercase tracking-wider flex items-center gap-1.5">
                          <Cpu className="w-4 h-4 text-[#bda373]" />
                          Simple Linear Regression Formulation (1-Period Lag, Verified)
                        </span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded">
                          R² = 66.69% (p = 0.025)
                        </span>
                      </div>

                      {/* Verified Wave-Only Formula Display */}
                      <div className="bg-stone-100 rounded-lg p-4 border border-stone-200">
                        <span className="block text-[10px] font-bold text-[#2a473d] uppercase tracking-wider mb-1">
                          Selected Operational Forecasting Equation (EnergyRanges6 Page 2):
                        </span>
                        <div className="font-mono text-xs text-[#2a473d] bg-white p-3 rounded-md border border-[#2a473d]/10 text-center select-all font-bold">
                          Erosion Vol (t+1) = 18.12 × CliffToeEnergy(t) + 3.82
                        </div>
                        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[9px] font-mono text-stone-500 font-bold">
                          <div className="bg-white/80 py-1.5 px-2 rounded border border-stone-200/70">
                            <span className="block text-[#2a473d]">Slope</span>
                            <span className="block text-xs text-stone-800 font-extrabold mt-0.5">18.12</span>
                          </div>
                          <div className="bg-white/80 py-1.5 px-2 rounded border border-stone-200/70">
                            <span className="block text-[#2a473d]">Intercept</span>
                            <span className="block text-xs text-stone-800 font-extrabold mt-0.5">3.82</span>
                          </div>
                          <div className="bg-white/80 py-1.5 px-2 rounded border border-stone-200/70">
                            <span className="block text-[#2a473d]">R²</span>
                            <span className="block text-xs text-stone-800 font-extrabold mt-0.5">66.69%</span>
                          </div>
                          <div className="bg-white/80 py-1.5 px-2 rounded border border-stone-200/70">
                            <span className="block text-[#2a473d]">p-Value</span>
                            <span className="block text-xs text-emerald-700 font-extrabold mt-0.5">0.025</span>
                          </div>
                        </div>
                      </div>

                      {/* Verified Table A: Selected Operational Model */}
                      <div className="space-y-2">
                        <span className="block text-[10px] font-bold text-[#2a473d] uppercase tracking-wider">
                          Selected Operational Model (1-Period Lag, Wave Energy Only, n = 7, df = 5)
                        </span>
                        <div className="overflow-x-auto border border-stone-200 rounded-lg bg-stone-50">
                          <table className="w-full text-left text-[10px] font-mono border-collapse">
                            <thead>
                              <tr className="bg-stone-100 text-[#2a473d] border-b border-stone-200 font-bold">
                                <th className="p-2">Variable</th>
                                <th className="p-2">Coefficient</th>
                                <th className="p-2">Std Error</th>
                                <th className="p-2">t-Statistic</th>
                                <th className="p-2">p-Value</th>
                                <th className="p-2 font-sans">Interpretation</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-stone-100 bg-white">
                                <td className="p-2 font-bold text-[#2a473d]">Intercept (Constant)</td>
                                <td className="p-2 text-stone-700 font-bold">3.82</td>
                                <td className="p-2 text-stone-500">9.09</td>
                                <td className="p-2 text-stone-600">0.42</td>
                                <td className="p-2 text-stone-500">0.692</td>
                                <td className="p-2 font-sans text-stone-600">Baseline background loss (not significantly different from 0)</td>
                              </tr>
                              <tr className="bg-white">
                                <td className="p-2 font-bold text-[#2a473d]">Cliff-Toe Energy (t) (MJ/m²)</td>
                                <td className="p-2 text-stone-700 font-bold">18.12</td>
                                <td className="p-2 text-stone-500">5.73</td>
                                <td className="p-2 text-stone-600">3.16</td>
                                <td className="p-2 text-emerald-700 font-bold">0.025</td>
                                <td className="p-2 font-sans text-stone-700 font-medium">Statistically significant predictor (p &lt; 0.05)</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="text-[9.5px] font-mono text-stone-600 bg-stone-100/90 border border-stone-200 rounded-md px-3 py-1.5 text-center">
                          R² = 66.69% | Adjusted R² = 60.03% | F(1, 5) = 10.01 | p = 0.0250 | MAE = 5.90 m³ (16.9%) | Spearman r<sub>s</sub> = 0.893 (p = 0.007)
                        </div>
                      </div>

                      {/* Verified Table B: Model Selection Check */}
                      <div className="space-y-2">
                        <span className="block text-[10px] font-bold text-[#2a473d] uppercase tracking-wider">
                          Model Selection Check — Why Rainfall Was Not Retained (n = 7)
                        </span>
                        <div className="overflow-x-auto border border-stone-200 rounded-lg bg-stone-50">
                          <table className="w-full text-left text-[9.5px] font-mono border-collapse">
                            <thead>
                              <tr className="bg-stone-100 text-[#2a473d] border-b border-stone-200 font-bold">
                                <th className="p-2 font-sans">Candidate 1-Period Lag Model</th>
                                <th className="p-2 text-center">k</th>
                                <th className="p-2">Unadj. R²</th>
                                <th className="p-2">Adjusted R²</th>
                                <th className="p-2">Overall Model p</th>
                                <th className="p-2 font-sans">Decision</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-stone-100 bg-emerald-50/40">
                                <td className="p-2 font-sans font-bold text-[#2a473d]">Wave Energy Only (Retained)</td>
                                <td className="p-2 text-center font-bold">1</td>
                                <td className="p-2 font-bold text-[#2a473d]">66.69%</td>
                                <td className="p-2 font-bold text-[#2a473d]">60.03%</td>
                                <td className="p-2 font-bold text-emerald-700">0.025 (Significant)</td>
                                <td className="p-2 font-sans font-bold text-emerald-800">Selected (parsimonious)</td>
                              </tr>
                              <tr className="border-b border-stone-100 bg-white">
                                <td className="p-2 font-sans text-stone-600">Rainfall Only</td>
                                <td className="p-2 text-center text-stone-500">1</td>
                                <td className="p-2 text-stone-500">0.06%</td>
                                <td className="p-2 text-stone-500">-19.93%</td>
                                <td className="p-2 text-stone-500">0.957 (Not sig.)</td>
                                <td className="p-2 font-sans text-stone-500">Rejected</td>
                              </tr>
                              <tr className="bg-white">
                                <td className="p-2 font-sans text-stone-700">Wave Energy + Rainfall</td>
                                <td className="p-2 text-center text-stone-600">2</td>
                                <td className="p-2 text-stone-600">73.45% (+6.76%)</td>
                                <td className="p-2 text-stone-600">60.18% (+0.15%)</td>
                                <td className="p-2 text-amber-700">0.070 (Partial rain p = 0.37)</td>
                                <td className="p-2 font-sans text-amber-800 font-semibold">Exploratory only (overfits n = 7)</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Dynamic Modal Real-time Result */}
                      <div className="bg-stone-50 p-3.5 rounded-lg border border-stone-200 flex justify-between items-center text-xs">
                        <div className="space-y-0.5 text-left">
                          <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-wider">Dynamic Modal Real-time Result (at {waveEnergyInput.toFixed(2)} MJ/m²)</span>
                          <span className="block font-bold text-[#1b2421]">Wave-Only Forecast (±5.90 m³ MAE: {waveForecastMetrics.rangeLow} – {waveForecastMetrics.rangeHigh} m³):</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xl font-mono font-extrabold text-[#2a473d]">{waveForecastMetrics.predicted} m³</span>
                        </div>
                      </div>

                    </div>
                  )}

                  {/* Core Project Card visual description */}
                  <div className="bg-[#e6e3dd]/30 rounded-xl p-4 border border-[#2a473d]/5 text-xs text-[#4a6b5d] flex items-start gap-3">
                    <Info className="w-5 h-5 text-[#bda373] shrink-0 mt-0.5" />
                    <div>
                      {zoomedProject === "technical-app" ? (
                        <>
                          <span className="block font-bold text-[#1b2421]">Dissertation Methodology Summary</span>
                          <span className="block text-[#1b2421]/75 mt-1">This summary documents the UAV-SfM datasets, ArcGIS DEM of Difference (DoD) parameters, and error-propagation thresholds used in Isabella McInnes&apos;s BSc Geography dissertation at the University of Sussex.</span>
                        </>
                      ) : zoomedProject === "wave-energy-app" ? (
                        <>
                          <span className="block font-bold text-[#1b2421]">Dissertation Wave-Energy Automation Summary</span>
                          <span className="block text-[#1b2421]/75 mt-1">Methodological summary of Isabella McInnes&apos;s BSc Geography dissertation wave-energy dataset and its post-dissertation Python automation port.</span>
                        </>
                      ) : zoomedProject === "energy-analytics" ? (
                        <>
                          <span className="block font-bold text-[#1b2421]">Excel Model Selection &amp; Validation Summary</span>
                          <span className="block text-[#1b2421]/75 mt-1">Extension of Isabella McInnes&apos;s BSc Geography dissertation dataset (University of Sussex) using EnergyRanges6 Excel analysis.</span>
                        </>
                      ) : (
                        <>
                          <span className="block font-bold text-[#1b2421]">Spatial Analytics Verification Ledger</span>
                          <span className="block text-[#1b2421]/75 mt-1">Illustrative UK environmental due diligence summary reflecting commercial RALR workflows from Isabella McInnes&apos;s Landmark Information Group placement.</span>
                        </>
                      )}
                    </div>
                  </div>

                </div>

                {/* COLUMN 2: Analytical Narrative & Thesis Extraction (5 cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-stone-100/60 p-5 sm:p-6 rounded-xl border border-[#2a473d]/5">
                  <div className="space-y-6">
                    
                    <div>
                      <span className="block text-[9px] font-bold text-[#2a473d] uppercase tracking-wider mb-1">Thesis &amp; Professional Ledger Extraction</span>
                      <h4 className="text-xl font-display font-bold text-[#1b2421]">Detailed Spatial Methodology Statement</h4>
                      <p className="text-xs text-[#1b2421]/60 mt-0.5">Author: Isabella McInnes, BSc (Hons) First-Class | University of Sussex</p>
                    </div>

                    <div className="space-y-4 text-xs text-[#1b2421]/80 leading-relaxed font-sans">
                      
                      {zoomedProject === "commercial-app" && (
                        <>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">1. Data Sourcing &amp; Spatial Joins</h5>
                            <p>Environment Agency Open Data (Historic Landfill Sites, Flood Zones), Natural England designated site boundaries, and Ordnance Survey mapping.</p>
                          </div>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">2. Risk Classification Framework</h5>
                            <p>A multi-criteria evaluation (MCE) was designed to categorize parcels based on proximity indicators: SSSI proximity (under 100m flags warning), historic landfill clearance (under 250m requires soil gas tests), and EA Fluvial Flood Zone intersections (Zone 3 triggers red warning).</p>
                          </div>
                        </>
                      )}

                      {zoomedProject === "technical-app" && (
                        <>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">1. 3D Point Cloud Generation</h5>
                            <p>Monthly UAV-SfM Digital Surface Models (DSMs) from Sept 2016 to May 2017 were supplied by project supervisor John Barlow. Imagery was originally captured using a DJI S1000 octocopter with a Nikon D810 FX DSLR (36 MP), georeferenced with differential GPS (dGPS) Ground Control Points, and reconstructed in ADAM 3DM software via camera calibration and bundle block adjustment.</p>
                          </div>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">2. DEM of Difference Error Masking</h5>
                            <p>Sequential monthly DSMs were subtracted in ArcGIS across 8 winter intervals (Sept–Oct through Apr–May) to create DEMs of Difference (DoDs). Applying the uniform ±0.07 m LoD reclassified changes within ±0.07 m as stable noise, while masking to the Zone B cliff-toe AOI (154 m × 8.2 m) excluded mobile beach debris. Positive depositional values (&gt; +0.07 m) were excluded so volumetric totals capture net cliff-face erosion (&lt; −0.07 m) only.</p>
                          </div>
                        </>
                      )}

                      {zoomedProject === "wave-energy-app" && (
                        <>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">1. Accumulated Excess Wave Energy Proxy</h5>
                            <p>Derived a hydrodynamic cumulative excess wave energy proxy (&Omega;<sub>e</sub>) by aligning 30-minute Seaford wave buoy significant wave height (H<sub>s</sub>) data with 15-minute Newhaven tide gauge sea level (S<sub>l</sub>) data via a nearest-neighbour tolerance join (&plusmn;15 min) after Chart Datum to ODN conversion (&minus;3.52 m). Excess energy accumulates only when total water level exceeds the critical cliff-toe threshold of <strong>3.2 m ODN</strong> (approx. MHWS).</p>
                          </div>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">2. 1-Period Lagged Regression Model</h5>
                            <p>Regressing excess wave energy against same-interval erosion yields a negligible synchronous correlation (R² = 0.0117). However, applying a 1-period temporal lag (18–43 day intervals) yields a statistically significant positive correlation (<strong>R² = 0.6669, r = 0.8166, p = 0.0250, n = 7, df = 5; Spearman r<sub>s</sub> = 0.893, p = 0.007</strong>), supporting the hypothesis that storm wave energy preconditions the cliff base via mechanical undercutting before collapse triggers.</p>
                          </div>
                        </>
                      )}

                      {zoomedProject === "energy-analytics" && (
                        <>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">1. Model Selection &amp; Rainfall Sensitivity</h5>
                            <p>While rainfall infiltration and pore-water pressure can theoretically accelerate chalk weathering, testing Poverty Bottom rainfall alongside cliff-toe wave energy on this single-winter series (n = 7) showed no statistically significant gain (<strong>Adjusted R²: 60.03% → 60.18%, partial p = 0.37</strong>). Retaining the simpler Wave-Only model avoids overfitting.</p>
                          </div>
                          <div className="bg-white p-4 rounded-lg border border-[#2a473d]/5">
                            <h5 className="font-bold text-[#2a473d] mb-1 uppercase tracking-wider text-[10px]">2. Predictive Accuracy &amp; Caveats</h5>
                            <p>The verified 1-period lag wave model (<strong>Erosion(t+1) = 18.12 × Energy(t) + 3.82</strong>) achieves <strong>R² = 66.69% (p = 0.025)</strong> and a Mean Absolute Error of <strong>5.90 m³ (16.9%)</strong>. Predictions are most reliable within the observed calibration range (0.50 – 2.55 MJ/m²); multi-year UAV and rainfall monitoring is required before operational engineering use.</p>
                          </div>
                        </>
                      )}

                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#2a473d]/10 flex flex-col gap-2.5">
                    <div className="flex justify-between items-center text-[10px] text-stone-500 font-bold uppercase tracking-wide">
                      <span>Certification Protocol</span>
                      <span className="text-[#2a473d]">Approved &amp; Audited</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-10 h-10 rounded bg-[#2a473d]/10 flex items-center justify-center font-bold text-[#2a473d] text-xs">
                        BSc
                      </div>
                      <div className="text-[10px] text-[#4a6b5d] leading-normal font-semibold">
                        <span className="block text-[#1b2421] font-bold">First-Class Honours Geography</span>
                        Certified spatial analytical skills under British academic and professional cartographic frameworks.
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Overlay Footer */}
              <div className="bg-stone-100 px-6 py-4 border-t border-[#2a473d]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4a6b5d] font-semibold">
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#bda373]" />
                  Verified spatial credentials. Ready for deployment inside corporate environmental roles.
                </span>
                <button
                  onClick={() => setZoomedProject(null)}
                  className="px-5 py-2 bg-[#2a473d] text-white rounded-lg font-bold hover:bg-[#1b2421] transition-all cursor-pointer"
                >
                  Close Spatial Ledger
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enlarged Cliff Erosion Animated GIF Lightbox */}
      <AnimatePresence>
        {isGifModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsGifModalOpen(false)}
            className="fixed inset-0 z-[100] bg-[#1b2421]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Cliff Erosion Map for December-January"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#fcfbf9] rounded-2xl border border-[#2a473d]/20 shadow-2xl max-w-5xl w-full overflow-hidden flex flex-col max-h-[92vh]"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#2a473d]/10 bg-white">
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#1b2421] truncate">
                    Cliff Erosion Map for December-January
                  </h3>
                  <p className="text-xs text-[#4a6b5d] font-medium">
                    Telscombe Cliffs · UAV-SfM Photogrammetry Study
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsGifModalOpen(false)}
                  aria-label="Close enlarged animation"
                  className="p-2 rounded-lg text-[#4a6b5d] hover:text-[#1b2421] hover:bg-[#e6e3dd]/60 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a473d]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 bg-[#1b2421] flex items-center justify-center overflow-auto">
                <img
                  key={gifModalRunId}
                  src={`/assets/aistudio/map_transition_once.gif?enlarge=${gifModalRunId}`}
                  alt="Enlarged animated map transition to Telscombe Cliffs coastal erosion"
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-lg"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-white border-t border-[#2a473d]/10 text-xs">
                <a
                  href="/assets/aistudio/AN_ASSESSMENT_OF_WINTER_STORM_DAMAGE_AT_TELSCOMBE_CLIFFS_Poster_6b857e2f.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2a473d] hover:text-[#1b2421] hover:underline whitespace-nowrap"
                >
                  <span>View Dissertation Summary Poster (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#bda373]" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsGifModalOpen(false)}
                  className="px-4 py-2 bg-[#2a473d] hover:bg-[#1b2421] text-[#fcfbf9] rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dissertation Podcast Media Player Modal */}
      <AnimatePresence>
        {isPodcastModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsPodcastModalOpen(false)}
            className="fixed inset-0 z-[100] bg-[#1b2421]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="The Delayed Collapse of Telscombe Cliffs Podcast"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#fcfbf9] rounded-2xl border border-[#2a473d]/20 shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh]"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#2a473d]/10 bg-white">
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#1b2421] truncate flex items-center gap-2">
                    <Headphones className="w-5 h-5 text-[#bda373] shrink-0" />
                    <span className="truncate">The Delayed Collapse of Telscombe Cliffs Podcast</span>
                  </h3>
                  <p className="text-xs text-[#4a6b5d] font-medium mt-0.5">
                    Telscombe Cliffs · BSc Geography Dissertation Walkthrough (5:01)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPodcastModalOpen(false)}
                  aria-label="Close podcast player"
                  className="p-2 rounded-lg text-[#4a6b5d] hover:text-[#1b2421] hover:bg-[#e6e3dd]/60 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a473d]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 bg-[#0d1117] flex items-center justify-center overflow-auto">
                <video
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[68vh] w-auto max-w-full rounded-lg shadow-2xl bg-black"
                >
                  <source src="/assets/aistudio/IM-Portfolio_32aa0cd2.mp4" type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-white border-t border-[#2a473d]/10 text-xs">
                <a
                  href="/assets/aistudio/IM-Portfolio_32aa0cd2.mp4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2a473d] hover:text-[#1b2421] hover:underline whitespace-nowrap"
                >
                  <span>Open Video in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#bda373]" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsPodcastModalOpen(false)}
                  className="px-4 py-2 bg-[#2a473d] hover:bg-[#1b2421] text-[#fcfbf9] rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
