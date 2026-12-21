import { Project, SkillCategory, EducationEntry, ExperienceEntry } from './types';

export const CV_PROFILE = {
  name: "Isabella McInnes",
  title: "BSc (Hons) Geography (First Class)",
  subtitle: "Graduate Environmental & GIS Consultant",
  email: "bellsmcinnes3191@gmail.com",
  phone: "07711864843",
  location: "Oxford / Reading (Willing to relocate)",
  linkedIn: "linkedin.com/in/isabella-mcinnes",
  summary: "I’m a First-Class Geography graduate specialising in GIS, environmental risk mapping, and spatial analysis. During my placement at Landmark Information Group, I produced Residential Agricultural Land Reports (RALRs) to flag flood zones and environmental liabilities for property transactions. Alongside due diligence work, I process remote sensing data, build Digital Elevation Models, and use Python and statistical analysis to model coastal erosion and geomorphic risk. I’m currently looking for a graduate GIS or environmental consultancy role."
};

export const PROJECTS: Project[] = [
  {
    id: "commercial-app",
    title: "Project 1: The Commercial Application",
    subtitle: "Flood Risk & Due Diligence Map",
    focus: "Environmental Due Diligence & Flood Risk (Landmark Information Group placement)",
    objective: "To identify environmental liabilities and flood zone designations for a proposed residential transaction.",
    tools: ["MAGIC", "Ordnance Survey MasterMap", "Spatial Join", "Buffer Analysis"],
    process: "Integrated multi-source spatial data to evaluate site viability, overlaying parcel boundaries with environmental constraints and supporting early-stage land acquisition strategies.",
    impact: "Delivered a corporate-standard Residential Agricultural Land Report (RALR) assessing environmental and flood risk under UK planning frameworks, successfully flagging key development liabilities for legal and commercial stakeholders.",
    visualDescription: "A professional, interactive map demonstrating real-world due diligence. Features custom layer overlays for historic landfills, SSSIs, and UK flood zones, incorporating full 'TALDOGS' cartographic elements."
  },
  {
    id: "technical-app",
    title: "Project 2: The Technical & Analytical Application",
    subtitle: "Coastal Change & Geomorphic Risk",
    focus: "3D Modelling, Remote Sensing & Geomorphic Risk (Sussex Dissertation)",
    objective: "To quantify winter storm damage and volumetric cliff erosion at Telscombe Cliffs.",
    tools: ["ArcGIS Pro", "UAV-SfM Photogrammetry", "Python", "DoD Analysis", "Error Propagation"],
    process: "Processed multi-temporal UAV imagery into 3D point clouds to generate Digital Surface Models (DSMs). Conducted DEM of Difference (DoD) analysis and applied a strict ±Level of Detection (LoD) threshold to filter sensor and terrain noise.",
    impact: "Proved via statistical lagged linear regression that 67% (R² = 0.67) of cliff erosion variability is linked directly to antecedent winter storm conditions (1-month lag), providing actionable datasets for coastal Shoreline Management Plans (SMPs).",
    visualDescription: "An interactive, side-by-side elevation model comparer alongside a simulated Level of Detection noise-filtering dashboard and regression chart."
  },
  {
    id: "wave-energy-app",
    title: "Project 3: Wave Energy & Lagged Regression Automation",
    subtitle: "Wave Energy Proxy & Lagged Regression Automation Engine",
    focus: "Data Automation & Hydrodynamic Time-Series Modelling (Dissertation Extension)",
    objective: "To automate the calculation of cumulative excess wave energy (Ωe) above the critical geomorphic threshold (3.2 m ODN) and reproduce the 1-period lagged regression model in Python.",
    tools: ["Python (pandas, numpy, scipy)", "Time-Series Alignment", "Lagged Linear Regression"],
    process: "Developed a deterministic Python pipeline (post-dissertation automation of my Excel workflow) that imports raw 30-minute Seaford wave buoy heights (Hs) and 15-minute Newhaven tide gauge levels (Sl), converts Chart Datum to ODN (-3.52 m), aligns timestamps with a nearest-neighbour tolerance join, computes excess wave energy above 3.2 m ODN, aggregates totals across the 8 UAV survey intervals, and runs 0- and 1-period lagged linear regression.",
    impact: "Replaced manual spreadsheet timestamp alignment across 253 days of monitoring (Sept 2016 – May 2017) with a reproducible script, reducing manual copy-paste error and confirming the dissertation's 1-period lagged regression (R² = 0.6669, p = 0.025).",
    visualDescription: "An interactive, syntax-highlighted Python environment executing the wave energy regressor with live-generated Spearman's Rank and R² results."
  },
  {
    id: "energy-analytics",
    title: "Project 4: Lagged Erosion Prediction & Climate Variable Testing",
    subtitle: "Wave Energy Forecasting & Rainfall Sensitivity in Excel",
    focus: "Predictive Modelling & Lag Sensitivity Analysis (Dissertation Extension)",
    objective: "To compare 0-, 1-, and 2-period lagged regressions of Cliff-Toe Excess Wave Energy, test whether adding monthly rainfall improves predictions, and build a calibrated Excel forecasting model.",
    tools: ["Microsoft Excel (SLOPE, INTERCEPT, CORREL, RSQ)", "Lagged Linear Regression", "Model Validation (Adjusted R², MAE)", "Python (scipy.stats)"],
    process: "Extended the dissertation Excel dataset (Sept 2016 – May 2017) by evaluating 0-, 1-, and 2-period temporal lags and testing Poverty Bottom rainfall as a secondary predictor. Evaluated candidate models using R², Adjusted R², p-values, and Mean Absolute Error (MAE) to avoid small-sample overfitting on n = 7 lagged intervals.",
    impact: "Calibrated the 1-period lagged wave-energy forecasting equation (Erosion(t+1) = 18.12 × Energy(t) + 3.82; R² = 66.69%, p = 0.025, MAE = 5.90 m³, matching Project 3). Demonstrated that although adding rainfall raised unadjusted R² to 73.45% (+6.76%), Adjusted R² remained virtually unchanged (60.03% to 60.18%, partial p = 0.37) — justifying wave energy alone as the most reliable model on a single-winter dataset.",
    visualDescription: "An interactive lagged erosion forecasting dashboard with calibrated wave-energy slider, MAE uncertainty range, lag/rainfall sensitivity comparisons, and live-updated regression fit curve."
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "GIS & Spatial Analysis",
    icon: "Map",
    skills: ["QGIS", "ArcGIS Pro", "MapInfo", "Ordnance Survey Data Integration", "DEM of Difference (DoD) Analysis", "Spatial Masking", "Network Analysis", "Buffer & Proximity Analysis"]
  },
  {
    title: "Remote Sensing & Photogrammetry",
    icon: "Camera",
    skills: ["Structure-from-Motion (SfM) processing", "3D Point Cloud analysis", "Digital Surface Model (DSM) generation", "UAV drone imagery processing", "Terrain extraction"]
  },
  {
    title: "Data Science & Modelling",
    icon: "Binary",
    skills: ["Python (Pandas, NumPy, SciPy)", "Statistical Regression Modelling", "Error Propagation & LoD Thresholding", "Hydrodynamic wave energy proxies", "Matplotlib / Seaborn plotting"]
  },
  {
    title: "Industry & Domain Knowledge",
    icon: "Briefcase",
    skills: ["Environmental Due Diligence", "UK Planning Frameworks (NPPF)", "Coastal Geomorphology", "Flood Risk Assessment", "Residential Agricultural Land Reports (RALR)", "Biodiversity Net Gain (BNG) concept support"]
  }
];

export const EDUCATION: EducationEntry = {
  institution: "University of Sussex",
  period: "Sept 2023 – May 2026",
  degree: "BSc (Hons) Geography",
  grade: "First Class Honours",
  modules: [
    "GIS (Geographic Information Systems)",
    "Environmental Impact & Risk Assessment",
    "Research Methods in Geography",
    "Climate Change & Environmental Monitoring",
    "Physical Geography Processes"
  ],
  dissertation: {
    title: "An Assessment of Winter Storm Damage at Telscombe Cliffs Using UAV-SfM Photogrammetry",
    points: [
      {
        category: "Spatial Analysis",
        description: "Conducted DEM of Difference (DoD) analysis in ArcGIS/QGIS to quantify volumetric cliff erosion, applying a strict ±LoD Level of Detection (LoD) threshold to isolate true geomorphic change from sensor noise."
      },
      {
        category: "Environmental Modelling",
        description: "Integrated hydrodynamic wave buoy and tidal gauge data to calculate cumulative excess wave energy proxies (∑E)."
      },
      {
        category: "Statistical Insights",
        description: "Utilized lagged linear regression to prove that 67% (R² = 0.67) of cliff erosion variability is caused by antecedent storm conditions (1-month lag), providing actionable insights for coastal Shoreline Management Plans (SMPs)."
      }
    ]
  }
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Landmark Information Group (Argyll Branch)",
    branch: "Argyll Branch",
    period: "June 2025 – July 2025",
    role: "Environmental & Planning Risk Consultant (Placement)",
    isPlacement: true,
    points: [
      "Produced technical Residential Agricultural Land Reports (RALR) using QGIS, identifying environmental liabilities and flood zone designations for legal stakeholders.",
      "Evaluated site viability for land and property transactions using professional geospatial tools (Ordnance Survey MasterMap).",
      "Supported the early stages of land acquisition by presenting data-driven planning strategies to residents and legal firms.",
      "Developed a robust understanding of UK planning regulations and environmental due diligence."
    ]
  },
  {
    company: "Hadden Hill Nursery",
    period: "June 2026 – Present",
    role: "Nursery Assistant",
    points: [
      "Enforce health, safety and allergen awareness protocols",
      "Coordinate daily communications between room leaders, maintaining professional service under fast-paced, high-pressure conditions"
    ]
  },
  {
    company: "Dobbies Garden Centres",
    period: "July 2024 – August 2025",
    role: "Customer Advisor (Part-Time)",
    points: [
      "Balanced part-time employment with full-time degree studies, managing complex inventory data and deliveries.",
      "Trusted to train new staff on POS systems and center operations during a major expansion phase."
    ]
  },
  {
    company: "Hilton DoubleTree",
    period: "August 2022 – May 2023",
    role: "Hotel Receptionist",
    points: [
      "Managed front-desk operations using the ONQ booking system, reconciling funds and handling guest data.",
      "Resolved high-pressure customer conflicts, receiving multiple recommendations for professional service.",
      "Trained in emergency protocols, including natural disaster response and fire safety management."
    ]
  }
];

export const AFFILIATIONS = [
  {
    title: "Student Member",
    organization: "Royal Geographical Society (RGS)",
    detail: "Actively involved in regional geographical lectures and networking within the environmental sector."
  },
  {
    title: "ArcGIS for Personal Use Licence",
    organization: "Esri UK",
    detail: "Includes access to ArcGIS Pro Advanced, Spatial Analyst, 3D Analyst, and the full Esri Training e-Learning catalogue for constant self-improvement."
  },
  {
    title: "Network Member",
    organization: "The Association for Geographic Information (AGI)",
    detail: "Engaged with the UK's leading professional body for geographical information principles, networking, and industry best practices."
  },
  {
    title: "Key Qualifications",
    organization: "Professional Credentials",
    detail: "Full Clean UK Driving Licence (2 years)"
  }
];
