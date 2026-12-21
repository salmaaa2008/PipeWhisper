import { useEffect, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  AudioLines,
  Check,
  ChevronDown,
  CircleHelp,
  Download,
  ExternalLink,
  FlaskConical,
  Gauge,
  Menu,
  Network,
  Radio,
  RotateCcw,
  ShieldAlert,
  Waves,
  X,
} from "lucide-react";

type Sensor = {
  id: string;
  x: number;
  y: number;
  status: "nominal" | "review" | "offline";
  score: string;
  quality: string;
  note: string;
};

const sensors: Sensor[] = [
  {
    id: "PW-014",
    x: 17,
    y: 47,
    status: "nominal",
    score: "0.18",
    quality: "Good",
    note: "No notable deviation in this simulated example.",
  },
  {
    id: "PW-021",
    x: 39,
    y: 47,
    status: "review",
    score: "0.76",
    quality: "Good",
    note: "Elevated simulated anomaly score. Requires independent inspection.",
  },
  {
    id: "PW-032",
    x: 63,
    y: 47,
    status: "nominal",
    score: "0.24",
    quality: "Fair",
    note: "Low simulated anomaly score; measurement quality is fair.",
  },
  {
    id: "PW-047",
    x: 83,
    y: 47,
    status: "offline",
    score: "—",
    quality: "Unavailable",
    note: "No simulated reading available for this sensor.",
  },
];

const navLinks = [
  ["Research", "#research"],
  ["Method", "#method"],
  ["Demonstration", "#demo"],
  ["Report", "#report"],
] as const;

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="PIPEWHISPER home">
        <span className="brand-mark"><AudioLines size={19} /></span>
        <span>PIPE<span className="brand-light">WHISPER</span></span>
      </a>

      <button
        className="mobile-menu-button"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav className={open ? "main-nav is-open" : "main-nav"}>
        {navLinks.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#demo" onClick={() => setOpen(false)}>
          Explore demo <ArrowRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function NetworkDiagram({
  selected,
  onSelect,
  showSensors,
}: {
  selected: string;
  onSelect: (id: string) => void;
  showSensors: boolean;
}) {
  return (
    <div className="network-visual" aria-label="Illustrative simulated pipe network">
      <div className="network-caption">
        <span><span className="legend-dot cyan" /> Distribution main</span>
        <span><span className="legend-dot amber" /> Sensor under review</span>
      </div>

      <div className="surface-line">
        <span>GROUND SURFACE</span>
        <span className="surface-building building-a" />
        <span className="surface-building building-b" />
        <span className="surface-building building-c" />
      </div>

      <svg className="pipe-svg" viewBox="0 0 1000 300" role="img" aria-label="Schematic underground pipe network">
        <defs>
          <linearGradient id="pipeGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4d8298" />
            <stop offset="45%" stopColor="#245166" />
            <stop offset="100%" stopColor="#102b3b" />
          </linearGradient>
        </defs>

        <path className="pipe-shadow" d="M70 145 H920 M210 145 V220 H370 M510 145 V225 H680 M770 145 V95 H900" />
        <path className="pipe-main" d="M70 145 H920" />
        <path className="pipe-branch" d="M210 145 V220 H370 M510 145 V225 H680 M770 145 V95 H900" />

        <circle className="junction" cx="210" cy="145" r="11" />
        <circle className="junction" cx="510" cy="145" r="11" />
        <circle className="junction" cx="770" cy="145" r="11" />

        <circle className="flow-pulse pulse-one" r="7">
          <animateMotion dur="5s" repeatCount="indefinite" path="M70 145 H920" />
        </circle>
        <circle className="flow-pulse pulse-two" r="5">
          <animateMotion dur="6s" repeatCount="indefinite" path="M70 145 H920" />
        </circle>
      </svg>

      {showSensors && (
        <div className="sensor-layer">
          {sensors.map((sensor) => (
            <button
              key={sensor.id}
              className={`sensor-pin sensor-${sensor.status} ${
                selected === sensor.id ? "sensor-selected" : ""
              }`}
              style={{ left: `${sensor.x}%`, top: `${sensor.y}%` }}
              onClick={() => onSelect(sensor.id)}
              aria-label={`Select simulated sensor ${sensor.id}, status ${sensor.status}`}
            >
              <span className="sensor-pulse" />
              <span className="sensor-id">{sensor.id}</span>
            </button>
          ))}
        </div>
      )}

      <div className="network-bottom-label">
        <span>SCHEMATIC NETWORK · NOT TO SCALE</span>
        <span>SIMULATED DEMONSTRATION</span>
      </div>
    </div>
  );
}

function SensorPanel({ sensor }: { sensor: Sensor }) {
  return (
    <aside className="sensor-panel">
      <div className="panel-topline">
        <span className="eyebrow">SELECTED SENSOR</span>
        <span className={`status-pill status-${sensor.status}`}>
          <span className="status-dot" /> {sensor.status}
        </span>
      </div>

      <h3>{sensor.id}</h3>
      <p className="panel-note">{sensor.note}</p>

      <div className="sensor-metrics">
        <div>
          <span className="metric-label">Anomaly score</span>
          <strong>{sensor.score}</strong>
        </div>
        <div>
          <span className="metric-label">Signal quality</span>
          <strong className="metric-small">{sensor.quality}</strong>
        </div>
      </div>

      <p className="interpretation-note">
        An anomaly score is not a leak probability or a confirmed diagnosis.
      </p>
    </aside>
  );
}

function App() {
  const [selectedId, setSelectedId] = useState("PW-021");
  const [showSensors, setShowSensors] = useState(true);
  const [showAnomaly, setShowAnomaly] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [reportAvailable, setReportAvailable] = useState(false);

  const selectedSensor =
    sensors.find((sensor) => sensor.id === selectedId) ?? sensors[0];

  const reportPath = `${import.meta.env.BASE_URL}research/PIPEWHISPER_Report.pdf`;

  useEffect(() => {
    const controller = new AbortController();

    fetch(reportPath, { method: "HEAD", signal: controller.signal })
      .then((response) => setReportAvailable(response.ok))
      .catch(() => setReportAvailable(false));

    return () => controller.abort();
  }, [reportPath]);

  return (
    <>
      <Header />

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="kicker">
              <span className="kicker-line" />
              RESEARCH PROTOTYPE · WATER INFRASTRUCTURE
            </div>

            <h1>
              Listen to the network.
              <br />
              <span>Understand its condition.</span>
            </h1>

            <p className="hero-lede">
              A research platform for condition-aware acoustic analysis,
              uncertainty-conscious machine learning, and infrastructure
              inspection support.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#demo">
                Explore the demonstration <ArrowRight size={16} />
              </a>
              <a className="button button-quiet" href="#research">
                Research overview <ArrowDown size={16} />
              </a>
            </div>

            <div className="hero-footnote">
              <CircleHelp size={15} />
              Research concept only. Demonstration measurements are simulated.
            </div>
          </div>

          <div className="hero-art" aria-label="Illustrative acoustic waveform">
            <div className="hero-art-top">
              <span>ACOUSTIC SIGNAL</span>
              <span>ILLUSTRATIVE</span>
            </div>
            <div className="waveform">
              {Array.from({ length: 54 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height: `${10 + Math.abs(Math.sin(i * 0.66) * Math.cos(i * 0.19)) * 76}%`,
                  }}
                />
              ))}
            </div>
            <div className="hero-art-bottom">
              <span>TIME DOMAIN</span>
              <span className="art-readout">SIGNAL → FEATURES → REVIEW</span>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div><Activity size={17} /><span>Signal processing</span></div>
          <div><FlaskConical size={17} /><span>Research methodology</span></div>
          <div><ShieldAlert size={17} /><span>Uncertainty-aware design</span></div>
          <div><Network size={17} /><span>Inspection decision support</span></div>
        </section>

        <section className="section-wrap research-section" id="research">
          <div className="section-heading">
            <div>
              <div className="kicker"><span className="kicker-line" /> RESEARCH OVERVIEW</div>
              <h2>From acoustic evidence<br />to informed inspection.</h2>
            </div>
            <p>
              Acoustic monitoring may help identify unusual infrastructure
              behaviour. Practical reliability depends on operating conditions,
              acquisition quality, generalization, and transparent treatment of
              uncertainty.
            </p>
          </div>

          <div className="research-grid">
            <article className="research-card">
              <span className="card-index">01 / QUESTION</span>
              <h3>Can models generalize?</h3>
              <p>
                Can inexpensive acoustic monitoring and condition-aware learning
                identify abnormal pipe behaviour across operating conditions while
                quantifying uncertainty and supporting inspection prioritization?
              </p>
            </article>

            <article className="research-card">
              <span className="card-index">02 / HYPOTHESES</span>
              <h3>What will be tested?</h3>
              <ul className="compact-list">
                <li>Time- and frequency-domain features may complement one another.</li>
                <li>Cross-condition tests may reveal weaknesses hidden by random splits.</li>
                <li>Uncertainty may help reduce misleading automated decisions.</li>
              </ul>
            </article>

            <article className="research-card">
              <span className="card-index">03 / LIMITATIONS</span>
              <h3>What can confound results?</h3>
              <p>
                Environmental noise, pipe materials, flow regimes, sensors, and
                dataset acquisition conditions can affect model performance. An
                anomaly is evidence for review—not confirmation of a physical leak.
              </p>
            </article>
          </div>
        </section>

        <section className="method-section" id="method">
          <div className="section-wrap">
            <div className="section-heading method-heading">
              <div>
                <div className="kicker"><span className="kicker-line" /> ANALYSIS PIPELINE</div>
                <h2>Preserve the path<br />from signal to decision.</h2>
              </div>
              <p>
                A modular pipeline makes each transformation inspectable and
                supports reproducible comparisons between baseline methods.
              </p>
            </div>

            <div className="pipeline">
              {[
                ["01", "Ingest", "Recording & metadata"],
                ["02", "Validate", "Format & signal checks"],
                ["03", "Process", "Filter & segment"],
                ["04", "Characterize", "Features & spectrum"],
                ["05", "Assess", "Model & uncertainty"],
                ["06", "Review", "Inspection support"],
              ].map(([number, title, description], index) => {
                const icons = [
                  <Radio key="radio" />,
                  <Check key="check" />,
                  <Waves key="waves" />,
                  <AudioLines key="audio" />,
                  <Gauge key="gauge" />,
                  <ShieldAlert key="shield" />,
                ];

                return (
                  <div className="pipeline-step" key={number}>
                    <span className="pipeline-number">{number}</span>
                    <span className="pipeline-icon">{icons[index]}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    {index < 5 && <ArrowRight className="pipeline-arrow" size={16} />}
                  </div>
                );
              })}
            </div>

            <div className="method-footer">
              <span>Baseline-first approach</span>
              <span>Grouped evaluation by independent acquisition groups</span>
              <span>Advanced models only when data supports them</span>
            </div>
          </div>
        </section>

        <section className="section-wrap demo-section" id="demo">
          <div className="section-heading">
            <div>
              <div className="kicker"><span className="kicker-line" /> INTERACTIVE DEMONSTRATION</div>
              <h2>Explore a simulated<br />monitoring network.</h2>
            </div>
            <p>
              Select a sensor to view example metadata. All readings and sensor
              states in this prototype are simulated and are not connected to
              physical equipment.
            </p>
          </div>

          <div className="demo-banner">
            <span className="demo-banner-dot" />
            SIMULATED DATA · NOT A LIVE SENSOR SYSTEM
          </div>

          <div className="dashboard">
            <div className="dashboard-toolbar">
              <div>
                <span className="eyebrow">NETWORK VIEW</span>
                <strong>
                  North test network <span className="sim-tag">SIMULATED</span>
                </strong>
              </div>

              <div className="toolbar-controls">
                <button
                  className={showSensors ? "tool-button active" : "tool-button"}
                  onClick={() => setShowSensors(!showSensors)}
                  type="button"
                >
                  <Radio size={15} /> Sensors <span>{showSensors ? "On" : "Off"}</span>
                </button>

                <button
                  className={showAnomaly ? "tool-button active" : "tool-button"}
                  onClick={() => setShowAnomaly(!showAnomaly)}
                  type="button"
                >
                  <Activity size={15} /> Anomaly <span>{showAnomaly ? "On" : "Off"}</span>
                </button>

                <button
                  className="tool-button icon-only"
                  onClick={() => setResetKey((key) => key + 1)}
                  type="button"
                  aria-label="Reset network view"
                  title="Reset network view"
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>

            <div key={resetKey} className="network-container">
              <NetworkDiagram
                selected={selectedId}
                onSelect={setSelectedId}
                showSensors={showSensors}
              />
              {!showAnomaly && (
                <div className="anomaly-toggle-notice">
                  Anomaly highlighting is off
                </div>
              )}
            </div>

            <div className="dashboard-footer">
              <div className="sensor-count"><strong>04</strong><span>simulated sensors</span></div>
              <div className="sensor-count"><strong>02</strong><span>nominal in this example</span></div>
              <div className="sensor-count"><strong>01</strong><span>requires data review</span></div>
              <div className="sensor-count"><strong>01</strong><span>unavailable reading</span></div>
            </div>
          </div>

          <SensorPanel sensor={selectedSensor} />

          <div className="priority-note">
            <div className="priority-icon"><ShieldAlert size={19} /></div>
            <div>
              <strong>Inspection priority is decision support, not diagnosis.</strong>
              <p>
                A future framework could combine anomaly evidence, infrastructure
                importance, historical observations, and measurement quality.
                Its weights require validation; uncertainty should prompt review
                or another measurement, not an assumption of safety.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrap report-section" id="report">
          <div className="report-card">
            <div className="report-icon"><FlaskConical size={21} /></div>
            <div className="report-copy">
              <div className="kicker"><span className="kicker-line" /> RESEARCH REPORT</div>
              <h2>Methods and findings</h2>
              <p>
                The scientific report is being prepared. Experimental results
                and citations will be added only after verification.
              </p>
              <div className="report-meta">
                <span>PIPEWHISPER research project</span>
                <span>Version 0.1 · Prototype</span>
              </div>
            </div>

            <div className="report-action">
              {reportAvailable ? (
                <a className="button button-primary" href={reportPath} download>
                  Download report <Download size={16} />
                </a>
              ) : (
                <span className="report-unavailable">
                  <CircleHelp size={16} /> PDF in preparation
                </span>
              )}
              <span className="report-path">/research/PIPEWHISPER_Report.pdf</span>
            </div>
          </div>
        </section>

        <section className="sources-section">
          <div className="section-wrap sources-inner">
            <div>
              <div className="kicker"><span className="kicker-line" /> REPRODUCIBILITY</div>
              <h2>Datasets require careful review.</h2>
              <p>
                Before using a dataset, verify its contents, license, labels,
                recording conditions, and citation. Do not merge sources without
                accounting for acquisition differences.
              </p>
            </div>

            <div className="source-links">
              <a href="https://data.mendeley.com/datasets/hkn8mxcjyz" target="_blank" rel="noreferrer">
                Mendeley · Acoustic-based data acquisition <ExternalLink size={14} />
              </a>
              <a href="https://data.mendeley.com/datasets/tbrnp6vrnj/1" target="_blank" rel="noreferrer">
                Mendeley · Experimental testbed simulations <ExternalLink size={14} />
              </a>
              <a href="https://zenodo.org/records/18631450" target="_blank" rel="noreferrer">
                Zenodo · Acoustic recording dataset <ExternalLink size={14} />
              </a>
              <a href="https://zenodo.org/records/1313116" target="_blank" rel="noreferrer">
                Zenodo · LeakDB benchmark <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark"><AudioLines size={17} /></span>
          <span>PIPE<span className="brand-light">WHISPER</span></span>
        </a>
        <span>Condition-aware acoustic intelligence for water infrastructure.</span>
        <a href="#top" className="back-top">
          Back to top <ChevronDown size={14} className="up-chevron" />
        </a>
      </footer>
    </>
  );
}

export default App;
