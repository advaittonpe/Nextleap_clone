
import { useState } from "react";
import "./CurriculumSection.css";
import { getContactPath } from "../../../utils/contactPath";

type Module = {
  title: string;
  sessions: string;
  description: string;
  topics: {
    label?: string;
    text: string;
  }[];
};

const modules: Module[] = [
  {
    title: "Foundations of Supply Chain Management",
    sessions: "Sessions 1–2",
    description:
      "Understand what a supply chain is, how it differs from logistics, and how strategy shapes its design.",
    topics: [
      {
        text: "Introduction to Supply Chain & Logistics: scope, stakeholders and the value chain",
      },
      {
        text: "Supply Chain Strategy & Design: push vs pull, lean vs agile, network design",
      },
      {
        label: "Analytics focus:",
        text: "SCOR KPIs, fill rate, perfect order %, strategic fit and the efficiency frontier",
      },
    ],
  },
  {
    title: "Procurement & Sourcing",
    sessions: "Sessions 3–4",
    description:
      "Select, evaluate and manage suppliers using total cost thinking.",
    topics: [
      {
        text: "Procurement Strategy & Supplier Selection: make vs buy, TCO, RFP/RFQ",
      },
      {
        text: "Supplier Relationship Management: Kraljic matrix, contracts, risk pooling",
      },
      {
        label: "Analytics focus:",
        text: "Weighted supplier scorecards, AHP, spend analysis and the 80/20 Pareto rule",
      },
    ],
  },
  {
    title: "Demand Planning & Forecasting",
    sessions: "Sessions 5–6",
    description:
      "Forecast demand and balance it against supply through S&OP.",
    topics: [
      {
        text: "Demand Forecasting Methods: moving average, exponential smoothing, seasonality, CPFR",
      },
      {
        text: "Sales & Operations Planning (S&OP) and Integrated Business Planning",
      },
      {
        label: "Analytics focus:",
        text: "MAD, MAPE, RMSE, bias, and S&OP dashboards (revenue at risk, demand-supply gap)",
      },
    ],
  },
  {
    title: "Inventory Management",
    sessions: "Sessions 7–8",
    description:
      "Hold enough stock to serve customers without tying up capital.",
    topics: [
      {
        text: "Inventory Concepts & Models: EOQ, reorder point, safety stock, ABC-XYZ",
      },
      {
        text: "Advanced Techniques: MRP, JIT and kanban, VMI, multi-echelon inventory",
      },
      {
        label: "Analytics focus:",
        text: "EOQ sensitivity, inventory turnover, service level vs cost, stock-out cost",
      },
    ],
  },
  {
    title: "Warehousing & Distribution",
    sessions: "Sessions 9–10",
    description:
      "Design and run efficient warehouses, from layout to automation.",
    topics: [
      {
        text: "Warehouse Design & Operations: layout, storage, pick-pack-ship, cross-docking",
      },
      {
        text: "WMS & Automation: barcode, RFID, AS/RS, robotics",
      },
      {
        label: "Analytics focus:",
        text: "Space utilisation, pick accuracy, throughput per hour, dock-to-stock time",
      },
    ],
  },
  {
    title: "Transportation Management",
    sessions: "Sessions 11–12",
    description:
      "Choose modes and carriers and plan routes that balance cost and service.",
    topics: [
      {
        text: "Transportation Modes & Selection: road, rail, air, sea, Incoterms, carriers",
      },
      {
        text: "Planning & Optimization: route optimisation, fleet, TMS, last-mile",
      },
      {
        label: "Analytics focus:",
        text: "Cost per tonne-km, carrier scorecards, route distance saved, fuel efficiency",
      },
    ],
  },
  {
    title: "Supply Chain Risk Management",
    sessions: "Sessions 13–14",
    description:
      "Identify supply chain risks and build resilience before disruption hits.",
    topics: [
      {
        text: "Risk Identification & Assessment: risk mapping, FMEA, black swan events",
      },
      {
        text: "Mitigation & Resilience: multi-sourcing, buffers, business continuity, nearshoring",
      },
      {
        label: "Analytics focus:",
        text: "Risk heat maps, probability-impact scoring, recovery time objective, stress testing",
      },
    ],
  },
  {
    title: "Global Supply Chain & Trade",
    sessions: "Sessions 15–16",
    description:
      "Navigate customs, trade documents and outsourced logistics.",
    topics: [
      {
        text: "International Trade & Customs: HS codes, trade documents, free trade zones",
      },
      {
        text: "Global Logistics & 3PL/4PL Management: selection, contracts, freight forwarding",
      },
      {
        label: "Analytics focus:",
        text: "Landed cost, duty optimisation, 3PL cost benchmarking and SLA compliance",
      },
    ],
  },
  {
    title: "Supply Chain Technology",
    sessions: "Sessions 17–18",
    description:
      "Understand the systems and digital tools that run modern supply chains.",
    topics: [
      {
        text: "ERP & Supply Chain Information Systems: SAP and Oracle modules, EDI, visibility platforms",
      },
      {
        text: "Digital Supply Chain: IoT, AI, blockchain and digital twins",
      },
      {
        label: "Analytics focus:",
        text: "Data quality scoring, automation ROI, ML forecast accuracy, anomaly detection",
      },
    ],
  },
  {
    title: "Lean & Agile Supply Chain",
    sessions: "Sessions 19–20",
    description:
      "Remove waste and build supply chains that respond quickly to change.",
    topics: [
      {
        text: "Lean Principles: 7 wastes, value stream mapping, 5S, kaizen",
      },
      {
        text: "Agile & Responsive Supply Chains: postponement, mass customisation, decoupling points",
      },
      {
        label: "Analytics focus:",
        text: "OEE, value-added ratio, bullwhip effect ratio, response time",
      },
    ],
  },
  {
    title: "Sustainable & Green Supply Chain",
    sessions: "Sessions 21–22",
    description:
      "Reduce the environmental footprint and manage returns and the circular economy.",
    topics: [
      {
        text: "Sustainability in Supply Chain: ESG, carbon footprint, sustainable sourcing",
      },
      {
        text: "Reverse Logistics & Circular Supply Chain: returns, refurbishing, take-back schemes",
      },
      {
        label: "Analytics focus:",
        text: "Scope 1/2/3 emissions, carbon cost per shipment, return rate, net recovery cost",
      },
    ],
  },
  {
    title: "Supply Chain Analytics & Performance",
    sessions: "Sessions 23–24",
    description:
      "Move from reporting to prediction and optimisation.",
    topics: [
      {
        text: "Descriptive & Diagnostic Analytics: dashboards, control tower, KPI trees",
      },
      {
        text: "Predictive & Prescriptive Analytics: LP and network models, simulation, decision support",
      },
      {
        label: "Analytics focus:",
        text: "OTIF dashboards, procurement spend cube, Monte Carlo simulation, optimisation gap",
      },
    ],
  },
  {
    title: "Supply Chain Finance & Cost Management",
    sessions: "Sessions 25–26",
    description:
      "Connect supply chain decisions to working capital and profitability.",
    topics: [
      {
        text: "Supply Chain Finance & Working Capital: cash-to-cash cycle, dynamic discounting",
      },
      {
        text: "Total Cost of Ownership & Cost-to-Serve: activity-based costing, benchmarking",
      },
      {
        label: "Analytics focus:",
        text: "C2C, DPO, DSO and DIO days, cost-to-serve by channel and customer, profitability waterfall",
      },
    ],
  },
  {
    title: "Capstone & Emerging Trends",
    sessions: "Sessions 27–28",
    description:
      "Look at where supply chains are heading, then present your capstone.",
    topics: [
      {
        text: "Emerging Trends: drones, 3D printing, hyperlocal fulfilment, reshoring",
      },
      {
        text: "Capstone Project Presentations, review and career pathways",
      },
      {
        label: "Analytics focus:",
        text: "Emerging technology KPIs and an end-to-end supply chain scorecard",
      },
    ],
  },
];

export default function CurriculumSection() {
  const [activeModule, setActiveModule] = useState<number | null>(0);

  const toggleModule = (index: number) => {
    setActiveModule((current) => (current === index ? null : index));
  };

  return (
    <section className="scl-curriculum" id="curriculum">
      <div className="scl-curriculum-container">
        <div className="scl-curriculum-heading">
          <span className="scl-curriculum-label">
            CURRICULUM OVERVIEW
          </span>

          <h2>14 Modules, Each With an Analytics Focus</h2>
        </div>

        <div className="scl-curriculum-list">
          {modules.map((module, index) => {
            const isActive = activeModule === index;

            return (
              <article
                className={`scl-curriculum-item ${
                  isActive ? "active" : ""
                }`}
                key={module.title}
              >
                <button
                  type="button"
                  className="scl-curriculum-trigger"
                  onClick={() => toggleModule(index)}
                  aria-expanded={isActive}
                >
                  <span className="scl-curriculum-title">
                    <span>
                      Module {String(index + 1).padStart(2, "0")}:
                    </span>{" "}
                    {module.title}
                    <span className="scl-curriculum-sessions">
                      ({module.sessions})
                    </span>
                  </span>

                  <span className="scl-curriculum-icon">
                    {isActive ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`scl-curriculum-content ${
                    isActive ? "expanded" : ""
                  }`}
                  aria-hidden={!isActive}
                >
                  <div className="scl-curriculum-content-inner">
                    <p className="scl-curriculum-description">
                      {module.description}
                    </p>

                    <ul>
                      {module.topics.map((topic, topicIndex) => (
                        <li key={topicIndex}>
                          <span className="scl-curriculum-bullet">
                            ◆
                          </span>

                          <span>
                            {topic.label && (
                              <strong>{topic.label} </strong>
                            )}
                            {topic.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="scl-curriculum-download">
          <a href={getContactPath()}>
            Download Full Curriculum <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
