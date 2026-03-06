import { useState } from "react";

const layers = [
  {
    id: "sources",
    label: "01 — Data Sources",
    color: "#FF4C60",
    bg: "rgba(255,76,96,0.08)",
    border: "rgba(255,76,96,0.3)",
    icon: "📦",
    tagline: "8 siloed government systems — never linked before",
    nodes: [
      { icon: "🏛️", name: "BJS / NCVS", desc: "National Crime Victimization Survey — gold-standard GBV prevalence data" },
      { icon: "🏥", name: "SPARCS", desc: "NYS Hospital Discharge Data — DV-related ER visits, IPV codes" },
      { icon: "⚖️", name: "OCA Court Records", desc: "Order of protection filings, domestic incident reports" },
      { icon: "🔒", name: "DOCCS", desc: "NYS corrections data — incarcerated women's demographics & offenses" },
      { icon: "🆘", name: "NNEDV / Shelters", desc: "DV hotline & shelter intake — capacity and utilization per district" },
      { icon: "📊", name: "Census ACS", desc: "Poverty, housing, demographics as spatial covariates" },
      { icon: "🗺️", name: "NYC Open Data", desc: "Council district boundaries, precinct shapefiles" },
      { icon: "🚔", name: "NYPD / NIBRS", desc: "Reported crime + policing intensity per district" },
    ],
    detail: {
      why: "No platform in the world currently links GBV prevalence data with corrections and hospital systems at the sub-city level. This is the core infrastructure gap.",
      how: "Agentic ETL agents with LLM-powered schema mapping auto-discover, ingest, and harmonize each source into a unified PostGIS spatial database — without centralizing sensitive survivor data.",
      novel: "Federated ingestion means raw data never leaves source systems. Only model gradients and aggregated statistics cross the API boundary."
    }
  },
  {
    id: "ingestion",
    label: "02 — Agentic Ingestion",
    color: "#7B4FFF",
    bg: "rgba(123,79,255,0.08)",
    border: "rgba(123,79,255,0.3)",
    icon: "⚙️",
    tagline: "LLM-orchestrated ETL + federated privacy-preserving ingestion",
    nodes: [
      { icon: "🤖", name: "Agentic ETL Orchestrator", desc: "LLM agents auto-map schemas, validate data quality, flag anomalies, and retry failed ingestion jobs" },
      { icon: "🔐", name: "Federated Learning Nodes", desc: "Flower / PySyft: model training happens at source — only gradients shared centrally" },
      { icon: "🗄️", name: "PostGIS Spatial Store", desc: "Aggregated spatial statistics, district-level features, model covariates" },
      { icon: "🕸️", name: "Neo4j Knowledge Graph", desc: "Entities: individuals, cases, services, districts, outcomes — linked across all systems" },
    ],
    detail: {
      why: "Survivor data is among the most sensitive that exists. Traditional ETL centralizing raw records is legally impossible and ethically indefensible.",
      how: "Federated learning (OpenSAFELY model) trains ML models across DV providers, hospitals, and courts without any raw data leaving source institutions.",
      novel: "The agentic orchestrator can autonomously discover new data dictionaries, propose schema mappings, and self-heal broken pipelines — no manual ETL maintenance."
    }
  },
  {
    id: "models",
    label: "03 — AI/ML Core Engine",
    color: "#00D4AA",
    bg: "rgba(0,212,170,0.08)",
    border: "rgba(0,212,170,0.3)",
    icon: "🧠",
    tagline: "Four cutting-edge ML paradigms — never combined for this problem",
    nodes: [
      { icon: "📐", name: "Bayesian Spatial Disaggregation", desc: "BYM2/CAR hierarchical models (Stan + PyMC) estimate GBV prevalence at council-district level from national surveys + local covariates" },
      { icon: "🕸️", name: "Graph Neural Network Pathways", desc: "GNN on the knowledge graph identifies & quantifies structural pathways from GBV exposure through criminal justice contact to incarceration" },
      { icon: "⚗️", name: "Causal Inference Engine", desc: "DoWhy structural causal models separate correlation from causation — which interventions actually reduce women's incarceration?" },
      { icon: "🧩", name: "RAG Policy Analyst", desc: "LLM + vector DB enables natural language queries: 'Which districts have high GBV but low shelter capacity?' answered in seconds" },
    ],
    detail: {
      why: "Existing research only establishes correlations between GBV and incarceration. Policymakers need causal estimates to know which interventions will actually work.",
      how: "Bayesian small-area estimation has been validated for GBV in India (Lancet 2023, 640 districts). No one has applied it to US council districts. BYM2 models borrow spatial strength across neighboring districts, achieving low uncertainty even with sparse data.",
      novel: "The combination of Bayesian spatial disaggregation + GNN pathway analysis + causal inference in a single unified platform is genuinely new — zero published precedent."
    }
  },
  {
    id: "privacy",
    label: "04 — Privacy & Consent",
    color: "#FF9500",
    bg: "rgba(255,149,0,0.08)",
    border: "rgba(255,149,0,0.3)",
    icon: "🛡️",
    tagline: "Survivor-controlled data sovereignty — blockchain + differential privacy",
    nodes: [
      { icon: "🔏", name: "Differential Privacy Engine", desc: "Calibrated Laplace noise injection on all published statistics — mathematically provable privacy guarantees (ε-DP)" },
      { icon: "⛓️", name: "Blockchain Consent Layer", desc: "On-chain consent tokens: survivors grant/revoke research access to their cross-system records with immutable audit trail" },
    ],
    detail: {
      why: "Federal law (VAWA, HIPAA, FERPA) prohibits data centralization for this population. Existing research stalls at IRB because no privacy architecture is proposed.",
      how: "Differential privacy adds mathematically calibrated noise so no individual can be re-identified from published statistics. Blockchain consent gives survivors legal agency over their data.",
      novel: "First proposed survivor-controlled consent infrastructure for cross-system GBV data research — directly responsive to VAWA 2022's mandate for improved data collection."
    }
  },
  {
    id: "outputs",
    label: "05 — PRISM Platform",
    color: "#00A8FF",
    bg: "rgba(0,168,255,0.08)",
    border: "rgba(0,168,255,0.3)",
    icon: "🖥️",
    tagline: "Four interfaces — for policymakers, researchers, providers, and agencies",
    nodes: [
      { icon: "🗺️", name: "Geospatial Dashboard", desc: "Next.js + Deck.gl: council district heatmaps of GBV prevalence estimates, incarceration rates, service gaps — with temporal animation" },
      { icon: "📋", name: "Policy Brief Generator", desc: "Auto-generates district-specific policy briefs — council members get a data narrative about their district's GBV landscape" },
      { icon: "🔌", name: "Open API", desc: "RESTful + GraphQL API for city agencies, academic researchers, and journalists — with rate limiting and tiered access" },
      { icon: "🚨", name: "Resource Gap Alerts", desc: "Real-time alerts when districts cross prevalence/capacity thresholds — 'District 36: GBV estimate in top quartile, only 12 shelter beds'" },
    ],
    detail: {
      why: "Data without accessible interfaces has zero policy impact. Every component maps to a specific decision-maker who currently lacks this information.",
      how: "Deck.gl renders 100K+ geospatial data points at 60fps in browser. The policy brief generator uses Claude API to write district-specific narratives from model outputs.",
      novel: "The resource gap alert system creates a real-time feedback loop between data and DV service allocation — never done at this resolution before."
    }
  }
];

const flowSteps = [
  { from: "Data Sources", to: "Agentic Ingestion", label: "Raw APIs / CSVs / SQL exports", color: "#FF4C60" },
  { from: "Agentic Ingestion", to: "AI/ML Core", label: "Federated gradients + spatial features", color: "#7B4FFF" },
  { from: "AI/ML Core", to: "Privacy Layer", label: "Raw model outputs (pre-publication)", color: "#00D4AA" },
  { from: "Privacy Layer", to: "PRISM Platform", label: "DP-sanitized statistics + consent-gated access", color: "#FF9500" },
  { from: "PRISM Platform", to: "End Users", label: "Dashboards, APIs, alerts, policy briefs", color: "#00A8FF" },
];

const metrics = [
  { value: "$1B+", label: "Annual Federal GBV Funding", sub: "VAWA + CDC + HUD + NIH" },
  { value: "1 in 4", label: "US Women Affected by IPV", sub: "Population-scale national importance" },
  { value: "79%", label: "Incarcerated Women w/ Prior Abuse", sub: "The data pipeline no one has built" },
  { value: "$182B", label: "Annual Mass Incarceration Cost", sub: "GDP impact addressable through data" },
  { value: "ZERO", label: "Existing Integrated Platforms", sub: "True market whitespace opportunity" },
  { value: "1 in 3", label: "Women Globally Affected", sub: "UN + WHO mandate for this infrastructure" },
];

export default function PRISMArchitecture() {
  const [activeLayer, setActiveLayer] = useState(null);
  const [activeTab, setActiveTab] = useState("why");

  const selected = layers.find(l => l.id === activeLayer);

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#080C14",
      color: "#E8EDF5",
      minHeight: "100vh",
      padding: "0",
      overflowX: "hidden"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0D1526 0%, #080C14 60%, #12082A 100%)",
        borderBottom: "1px solid rgba(255,76,96,0.2)",
        padding: "48px 40px 36px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(255,76,96,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(123,79,255,0.08) 0%, transparent 50%)",
          pointerEvents: "none"
        }} />
        <div style={{ position: "relative", maxWidth: 900 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(255,76,96,0.12)",
            border: "1px solid rgba(255,76,96,0.3)",
            borderRadius: 4,
            padding: "4px 14px",
            fontSize: 11,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#FF4C60",
            marginBottom: 16,
            fontFamily: "'Courier New', monospace"
          }}>
            NYU CUSP Hackathon 2026 · GBV × Mass Incarceration Track
          </div>
          <h1 style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 700,
            margin: "0 0 8px",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            fontFamily: "'Georgia', serif"
          }}>
            <span style={{ color: "#FF4C60" }}>PRISM</span>
          </h1>
          <p style={{
            fontSize: 18,
            color: "#8A9BB5",
            margin: "0 0 8px",
            fontStyle: "italic"
          }}>
            Policy Research Infrastructure for Spatial Modeling
          </p>
          <p style={{
            fontSize: 14,
            color: "#5A6B85",
            margin: 0,
            maxWidth: 600,
            lineHeight: 1.6,
            fontFamily: "'Courier New', monospace"
          }}>
            A federated AI platform that links gender-based violence data with mass incarceration systems — estimating GBV prevalence at NYC council district resolution for the first time.
          </p>
        </div>
      </div>

      {/* Impact Metrics */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 1,
        background: "rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.06)"
      }}>
        {metrics.map((m, i) => (
          <div key={i} style={{
            padding: "24px 28px",
            background: "#080C14",
            borderRight: i % 3 !== 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
            borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none"
          }}>
            <div style={{
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              color: i % 2 === 0 ? "#FF4C60" : "#7B4FFF",
              letterSpacing: "-0.02em",
              lineHeight: 1
            }}>{m.value}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#C8D5E8", marginTop: 6 }}>{m.label}</div>
            <div style={{ fontSize: 11, color: "#4A5A72", marginTop: 3, fontFamily: "'Courier New', monospace" }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ padding: "40px 40px 60px", maxWidth: 1000, margin: "0 auto" }}>

        {/* Section title */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#FF4C60", fontFamily: "'Courier New', monospace", marginBottom: 8 }}>
            System Architecture
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0, color: "#E8EDF5", letterSpacing: "-0.02em" }}>
            Five-Layer Architecture
          </h2>
          <p style={{ color: "#5A6B85", marginTop: 8, fontSize: 14 }}>Click any layer to explore the technical detail</p>
        </div>

        {/* Architecture Layers */}
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {layers.map((layer, idx) => (
            <div
              key={layer.id}
              onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
              style={{
                background: activeLayer === layer.id ? layer.bg : "rgba(255,255,255,0.02)",
                border: `1px solid ${activeLayer === layer.id ? layer.border : "rgba(255,255,255,0.06)"}`,
                borderRadius: 8,
                cursor: "pointer",
                transition: "all 0.2s ease",
                overflow: "hidden"
              }}
            >
              {/* Layer Header */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "20px 24px",
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 8,
                  background: `${layer.color}18`,
                  border: `1px solid ${layer.color}33`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  flexShrink: 0
                }}>
                  {layer.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: layer.color, fontFamily: "'Courier New', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    {layer.label}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#C8D5E8", marginTop: 2 }}>
                    {layer.tagline}
                  </div>
                </div>
                <div style={{
                  fontSize: 12,
                  color: layer.color,
                  transform: activeLayer === layer.id ? "rotate(90deg)" : "rotate(0deg)",
                  transition: "transform 0.2s",
                  fontFamily: "monospace"
                }}>▶</div>
              </div>

              {/* Expanded Content */}
              {activeLayer === layer.id && (
                <div style={{ padding: "0 24px 24px", borderTop: `1px solid ${layer.border}` }}>
                  {/* Nodes Grid */}
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    gap: 10,
                    marginTop: 20,
                    marginBottom: 24
                  }}>
                    {layer.nodes.map((node, ni) => (
                      <div key={ni} style={{
                        background: "rgba(0,0,0,0.3)",
                        border: `1px solid ${layer.border}`,
                        borderRadius: 6,
                        padding: "14px 16px"
                      }}>
                        <div style={{ fontSize: 18, marginBottom: 6 }}>{node.icon}</div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#E8EDF5", marginBottom: 4 }}>{node.name}</div>
                        <div style={{ fontSize: 11, color: "#5A6B85", lineHeight: 1.5 }}>{node.desc}</div>
                      </div>
                    ))}
                  </div>

                  {/* Detail Tabs */}
                  <div style={{
                    background: "rgba(0,0,0,0.3)",
                    border: `1px solid ${layer.border}`,
                    borderRadius: 8,
                    overflow: "hidden"
                  }}>
                    <div style={{ display: "flex", borderBottom: `1px solid ${layer.border}` }}>
                      {["why", "how", "novel"].map(tab => (
                        <button
                          key={tab}
                          onClick={e => { e.stopPropagation(); setActiveTab(tab); }}
                          style={{
                            flex: 1,
                            padding: "10px",
                            background: activeTab === tab ? `${layer.color}20` : "transparent",
                            border: "none",
                            color: activeTab === tab ? layer.color : "#5A6B85",
                            fontSize: 11,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            cursor: "pointer",
                            fontFamily: "'Courier New', monospace",
                            transition: "all 0.15s"
                          }}
                        >
                          {tab === "why" ? "Why It Matters" : tab === "how" ? "How It Works" : "What's Novel"}
                        </button>
                      ))}
                    </div>
                    <div style={{ padding: "16px 20px" }}>
                      <p style={{ fontSize: 13, color: "#8A9BB5", lineHeight: 1.7, margin: 0 }}>
                        {layer.detail[activeTab]}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Data Flow */}
        <div style={{ marginTop: 48 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#FF4C60", fontFamily: "'Courier New', monospace", marginBottom: 8 }}>
            End-to-End Data Flow
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 20px", color: "#E8EDF5", letterSpacing: "-0.02em" }}>
            How data moves through PRISM
          </h2>
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 10,
            padding: "28px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 0
          }}>
            {flowSteps.map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "stretch", gap: 0 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 40, flexShrink: 0 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: step.color,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0, zIndex: 1
                  }}>{i + 1}</div>
                  {i < flowSteps.length - 1 && (
                    <div style={{ flex: 1, width: 2, background: `linear-gradient(${step.color}, ${flowSteps[i+1].color})`, minHeight: 32, marginTop: 4, marginBottom: 4 }} />
                  )}
                </div>
                <div style={{ padding: "0 0 i < flowSteps.length - 1 ? 24 : 0 20px", marginBottom: i < flowSteps.length - 1 ? 16 : 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#C8D5E8", marginBottom: 2 }}>
                    {step.from} → {step.to}
                  </div>
                  <div style={{ fontSize: 11, color: "#4A5A72", fontFamily: "'Courier New', monospace" }}>
                    {step.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div style={{ marginTop: 48 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#FF4C60", fontFamily: "'Courier New', monospace", marginBottom: 8 }}>
            Full Tech Stack
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 20px", color: "#E8EDF5", letterSpacing: "-0.02em" }}>
            What you're building with
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 8
          }}>
            {[
              { cat: "ML / AI", items: ["Stan", "PyMC", "Flower (FL)", "PySyft", "PyG", "DGL", "DoWhy", "Claude API"] },
              { cat: "Data Engineering", items: ["PostGIS", "Neo4j", "Apache Airflow", "dbt", "Pandas", "GeoPandas", "PySAL"] },
              { cat: "Frontend", items: ["Next.js", "Deck.gl", "Mapbox GL", "D3.js", "Recharts"] },
              { cat: "Backend", items: ["FastAPI", "GraphQL", "PostgreSQL", "Redis", "Docker"] },
              { cat: "Privacy / Security", items: ["OpenDP (DP)", "Solidity (consent)", "Ethereum / Polygon", "HIPAA-compliant infra"] },
              { cat: "Infra / DevOps", items: ["AWS GovCloud", "Terraform", "GitHub Actions", "Pytest"] },
            ].map((group, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                padding: "16px"
              }}>
                <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#FF4C60", fontFamily: "'Courier New', monospace", marginBottom: 10 }}>
                  {group.cat}
                </div>
                {group.items.map((item, j) => (
                  <div key={j} style={{
                    fontSize: 12,
                    color: "#8A9BB5",
                    padding: "4px 0",
                    borderTop: j > 0 ? "1px solid rgba(255,255,255,0.04)" : "none"
                  }}>{item}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* NIW + Investor pitch */}
        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{
            background: "rgba(255,76,96,0.04)",
            border: "1px solid rgba(255,76,96,0.2)",
            borderRadius: 10,
            padding: "24px"
          }}>
            <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#FF4C60", fontFamily: "'Courier New', monospace", marginBottom: 12 }}>
              EB-2 NIW Narrative
            </div>
            <p style={{ fontSize: 13, color: "#8A9BB5", lineHeight: 1.7, margin: "0 0 12px" }}>
              "Building AI-powered data infrastructure to measure and reduce gender-based violence and its connection to mass incarceration — reducing $182B/yr in incarceration costs and improving outcomes for 1 in 4 American women."
            </p>
            <div style={{ fontSize: 11, color: "#4A5A72", fontFamily: "'Courier New', monospace" }}>
              Dhanasar Prong 1 ✓ Substantial merit (public health + economic)<br />
              Dhanasar Prong 2 ✓ Well-positioned (unique AI + GIS + justice expertise)<br />
              Dhanasar Prong 3 ✓ National benefit (VAWA mandate, federal data gap)
            </div>
          </div>
          <div style={{
            background: "rgba(123,79,255,0.04)",
            border: "1px solid rgba(123,79,255,0.2)",
            borderRadius: 10,
            padding: "24px"
          }}>
            <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#7B4FFF", fontFamily: "'Courier New', monospace", marginBottom: 12 }}>
              Investor / Funder Landscape
            </div>
            <div style={{ fontSize: 12, color: "#8A9BB5", lineHeight: 1.8 }}>
              <div>💰 MacArthur Foundation — $500M Safety + Justice Challenge</div>
              <div>💰 Arnold Ventures — criminal justice data infrastructure</div>
              <div>💰 Chan Zuckerberg Initiative — backed Recidiviz ($14M+)</div>
              <div>💰 Pivotal Ventures (M. French Gates) — GBV tech</div>
              <div>💰 VAWA OVW federal grants — direct government contract path</div>
              <div>💰 NIJ / NSF — research grant path for spatial methodology</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: 48,
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#FF4C60", letterSpacing: "-0.01em" }}>PRISM</div>
            <div style={{ fontSize: 11, color: "#4A5A72", fontFamily: "'Courier New', monospace" }}>Policy Research Infrastructure for Spatial Modeling</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 11, color: "#4A5A72", fontFamily: "'Courier New', monospace" }}>
            <div>NYU CUSP Hackathon 2026</div>
            <div>GBV × Mass Incarceration Track</div>
            <div style={{ color: "#FF4C60", marginTop: 4 }}>March 5–7, 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
}
