export const chapters = [
  {
    index: 'I',
    domain: 'Physics Foundation',
    headline: 'Quantum mechanics and classical electrodynamics — studied at Griffiths level.',
    body: `From solving the time-independent Schrödinger equation to deriving Maxwell's
    equations in matter, the physics background informs everything downstream:
    how electrons behave in a ZnO crystal, why TiO₂ has a 3.2 eV bandgap, and how
    spectroscopy techniques reveal what no microscope can see.`,
    equation: { latex: String.raw`\hat{H}\,|\psi\rangle = E\,|\psi\rangle`, label: 'Time-independent Schrödinger equation' },
    accent: 'Physics',
  },
  {
    index: 'II',
    domain: 'The Laboratory',
    headline: 'Ternary ZnO-SiO₂-TiO₂ nanocomposite synthesis via hydrothermal method.',
    body: `Hydrothermal synthesis in a Teflon-lined autoclave at controlled temperature
    and pressure. Characterisation via X-ray diffraction (XRD), UV-Vis spectroscopy,
    SPSS for statistical analysis, and OriginPro for publication-quality plots.
    Each sharp Bragg peak is a crystallographic fingerprint.`,
    equation: { latex: String.raw`2d\sin\theta = n\lambda`, label: "Bragg's Law — the basis of XRD" },
    accent: 'Materials Science',
  },
  {
    index: 'III',
    domain: 'Data & Machines',
    headline: 'Predictive modelling, EDA pipelines, and interactive data applications.',
    body: `From a 870-record grade-prediction dataset to Streamlit dashboards with
    dynamic column detection: the same rigour applied in the lab — measure, model,
    validate — maps directly to scikit-learn pipelines. Data is just another kind
    of experiment.`,
    equation: { latex: String.raw`\hat{y} = \sum_{k=1}^{K} h_k(\mathbf{x})\,\theta_k`, label: 'Ensemble model prediction' },
    accent: 'Machine Learning',
  },
]
