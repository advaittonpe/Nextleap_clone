
import { useEffect, useState } from "react";
import "./CurriculumSection.css";
import { getContactPath } from "../../../utils/contactPath";

const modules = [
  {
    id: "module-1",
    number: "1",
    title: "Foundations & Lab Setup",
    weeks: "Weeks 1–4",
    tool: "Kali Linux",
    content: [
      {
        week: 1,
        title: "Cybersecurity Fundamentals & Course Concept",
        topics: [
          ["Cybersecurity basics, CIA Triad", "Confidentiality, integrity and availability, and how they shape every security decision."],
          ["Types of threats: Malware, Phishing, Social Engineering", "How common attacks work and how organisations defend against them."],
          ["Virtualization concepts", "Virtual machines, hypervisors and why safe, isolated labs matter for security practice."],
          ["Install VirtualBox & Kali Linux", "Set up your own virtual lab with Kali Linux for the hands-on work that follows."],
        ],
        outcome: "Build strong foundational understanding and set up a working lab environment.",
      },
      {
        week: 2,
        title: "Linux & Networking Basics",
        topics: [
          ["Linux commands & file system", "Navigate the Linux file system and use the command line confidently."],
          ["OSI Model & TCP/IP", "How data moves across a network, layer by layer."],
          ["IP Addressing & Protocols (HTTP, DNS, FTP)", "Addressing, subnets and the everyday protocols attackers and defenders both rely on."],
          ["Wireshark packet capture", "Capture and read live network traffic to see protocols in action."],
        ],
        outcome: "Understand system navigation and basic networking concepts.",
      },
      {
        week: 3,
        title: "Operating System Security",
        topics: [
          ["Authentication & Authorization", "Passwords, multi-factor authentication and how systems decide who can do what."],
          ["Access Control Models", "DAC, MAC and RBAC, and when each model is used."],
          ["Windows & Linux Security", "Hardening both platforms and spotting common misconfigurations."],
          ["User permissions & firewall basics", "Managing users, groups and file permissions, and configuring basic firewall rules."],
        ],
        outcome: "Secure systems and manage access controls effectively.",
      },
      {
        week: 4,
        title: "Network Scanning",
        topics: [
          ["Reconnaissance and enumeration", "Gathering information about targets and services in an authorised lab environment."],
          ["Nmap scanning", "Discover hosts, open ports and running services with Nmap."],
          ["Netdiscover", "Map devices on a local network with Netdiscover."],
        ],
        outcome: "Identify network vulnerabilities and analyse traffic.",
      },
    ],
  },
  {
    id: "module-2",
    number: "2",
    title: "Ethical Hacking",
    weeks: "Weeks 5–8",
    tool: "Metasploit",
    content: [
      {
        week: 5,
        title: "Vulnerability Assessment",
        topics: [
          ["CVE & CVSS", "How vulnerabilities are catalogued and scored, and how to prioritise them by severity."],
          ["Vulnerability scanning concepts", "Scan types, false positives and how to read and validate scan results."],
          ["Nikto scanning", "Scan web servers for known issues and misconfigurations with Nikto."],
        ],
        outcome: "Identify and assess system vulnerabilities.",
      },
      {
        week: 6,
        title: "Web Security & OWASP",
        topics: [
          ["OWASP Top 10", "The most critical web application risks and how each one arises."],
          ["SQL Injection basics", "How injection flaws work in a controlled lab and how developers prevent them."],
        ],
        outcome: "Understand and exploit common web security flaws.",
      },
      {
        week: 7,
        title: "Penetration Testing",
        topics: [
          ["Pentesting lifecycle", "Planning, scoping, testing, reporting and the rules of engagement for an authorised test."],
          ["Metasploit framework", "Use Metasploit in your lab to test known vulnerabilities in a structured way."],
        ],
        outcome: "Perform structured penetration testing.",
      },
      {
        week: 8,
        title: "Cryptography",
        topics: [
          ["Encryption & hashing", "Symmetric and asymmetric encryption, hash functions and where each is used."],
          ["RSA basics", "How public-key cryptography works and how RSA secures communication."],
          ["Hashcat tool", "Audit password strength and understand cracking risk with Hashcat in a lab."],
        ],
        outcome: "Understand data protection techniques.",
      },
    ],
  },
  {
    id: "module-3",
    number: "3",
    title: "Digital Forensics",
    weeks: "Weeks 9–12",
    tool: "Autopsy",
    content: [
      {
        week: 9,
        title: "Introduction to Digital Forensics",
        topics: [
          ["Types of forensics", "Computer, network, mobile and memory forensics and what each investigates."],
          ["Legal aspects", "Chain of custody, evidence handling and the legal rules around investigations."],
          ["Autopsy tool", "Open and analyse a forensic case with Autopsy."],
        ],
        outcome: "Understand forensic investigation basics.",
      },
      {
        week: 10,
        title: "Disk Forensics",
        topics: [
          ["File systems", "How NTFS, FAT and ext store data, and where deleted or hidden evidence can remain."],
          ["FTK Imager", "Create forensic disk images and examine evidence without altering the original."],
        ],
        outcome: "Analyse disk-level evidence.",
      },
      {
        week: 11,
        title: "Network Forensics",
        topics: [
          ["Packet analysis", "Trace suspicious activity through captured network traffic."],
          ["PCAP analysis", "Reconstruct events and identify indicators of attack from PCAP files."],
        ],
        outcome: "Investigate network-based attacks.",
      },
      {
        week: 12,
        title: "Memory Forensics",
        topics: [
          ["RAM analysis", "Why volatile memory matters and what it can reveal about running threats."],
          ["Volatility tool", "Inspect processes, connections and artefacts in a memory dump with Volatility."],
        ],
        outcome: "Analyse memory for hidden threats.",
      },
    ],
  },
  {
    id: "module-4",
    number: "4",
    title: "Advanced Security & Capstone",
    weeks: "Weeks 13–16",
    tool: "Splunk",
    content: [
      {
        week: 13,
        title: "SIEM & SOC",
        topics: [
          ["SIEM concepts", "Log collection, correlation and alerting across an organisation."],
          ["SOC operations", "How a Security Operations Centre works, from monitoring to escalation."],
          ["Splunk basics", "Search, filter and visualise security events in Splunk."],
        ],
        outcome: "Monitor and analyse security events.",
      },
      {
        week: 14,
        title: "Incident Response",
        topics: [
          ["Incident response lifecycle", "Preparation, detection, containment, eradication, recovery and lessons learned."],
          ["Attack simulation", "Respond to a simulated attack in the lab, step by step."],
        ],
        outcome: "Handle real-world cyber incidents.",
      },
      {
        week: 15,
        title: "Governance & Risk Management",
        topics: [
          ["ISO 27001", "The international standard for information security management systems."],
          ["NIST framework", "Identify, protect, detect, respond and recover with the NIST cybersecurity framework."],
          ["Risk assessment", "Identify assets, threats and impact, then rate and treat risks."],
        ],
        outcome: "Understand compliance and risk handling.",
      },
      {
        week: 16,
        title: "Capstone Project & Final Assessment",
        topics: [
          ["Penetration testing / Forensics / Network analysis", "Choose a track and apply your skills to a realistic scenario."],
          ["Vulnerability scanning & exploitation", "Find, validate and test weaknesses in your capstone lab environment."],
          ["Final report & presentation", "Document your findings professionally and present them like a security consultant."],
        ],
        outcome: "Apply complete cybersecurity skills in a real-world scenario.",
      },
    ],
  },
];

export default function CurriculumSection() {
  const [activeModule, setActiveModule] = useState("module-1");

  useEffect(() => {
    const sections = modules
      .map((module) => document.getElementById(module.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveModule(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToModule = (id: string) => {
    setActiveModule(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="cyber-curriculum" id="curriculum">
      <div className="cyber-curriculum-heading">
        <span className="cyber-curriculum-label">
          CURRICULUM IN DETAIL
        </span>

        <h2>A Week-by-Week Curriculum</h2>

        <p>
          A 16-week, hands-on path through virtualization, network security,
          web security, penetration testing, cryptography and digital
          forensics. Pick a module on the left to see exactly what you will
          learn each week and what you will be able to do by the end of it.
        </p>
      </div>

      <div className="cyber-curriculum-layout">
        <aside className="cyber-curriculum-sidebar">
          <div className="cyber-curriculum-sidebar-inner">
            <nav className="cyber-module-nav">
              {modules.map((module) => (
                <button
                  type="button"
                  key={module.id}
                  className={`cyber-module-link ${
                    activeModule === module.id ? "active" : ""
                  }`}
                  onClick={() => scrollToModule(module.id)}
                >
                  <span className="cyber-module-number">
                    {module.number}
                  </span>

                  <span className="cyber-module-info">
                    <strong>{module.title}</strong>
                    <small>{module.weeks}</small>
                  </span>
                </button>
              ))}
            </nav>

            <a
              href={getContactPath()}
              className="cyber-curriculum-download"
            >
              Download Full Curriculum <span>→</span>
            </a>
          </div>
        </aside>

        <div className="cyber-curriculum-main">
          {modules.map((module) => (
            <article
              className="cyber-module-panel"
              id={module.id}
              key={module.id}
            >
              <header className="cyber-module-header">
                <div>
                  <span className="cyber-module-eyebrow">
                    Module {module.number} · {module.weeks}
                  </span>
                  <h3>{module.title}</h3>
                </div>

                <span className="cyber-module-tool">
                  {module.tool}
                </span>
              </header>

              {module.content.map((week) => (
                <section className="cyber-week" key={week.week}>
                  <div className="cyber-week-heading">
                    <span>Week {week.week}</span>
                    <h4>{week.title}</h4>
                  </div>

                  <div className="cyber-week-topics">
                    {week.topics.map(([title, description]) => (
                      <div className="cyber-topic" key={title}>
                        <span className="cyber-topic-dot" />
                        <div>
                          <h5>{title}</h5>
                          <p>{description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cyber-week-outcome">
                    <span className="cyber-outcome-icon">◎</span>
                    <p>
                      <strong>Week {week.week} outcome:</strong>{" "}
                      {week.outcome}
                    </p>
                  </div>
                </section>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
