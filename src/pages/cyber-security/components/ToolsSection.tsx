
import "./ToolsSection.css";

const tools = [
  {
    number: "1",
    title: "Ethical Hacking Tools",
    description:
      "Learn to work with Kali Linux, Nmap, Burp Suite, and Metasploit to perform network scanning, vulnerability assessments, and penetration testing in controlled lab environments.",
  },
  {
    number: "2",
    title: "Security Monitoring Platforms",
    description:
      "Gain practical experience with Wireshark, Splunk, Microsoft Defender, and SIEM platforms to monitor networks, detect threats, and investigate security incidents.",
  },
  {
    number: "3",
    title: "Virtual Labs & Security Environments",
    description:
      "Build hands-on skills using virtual machines and realistic cyber security lab environments to practise defensive techniques, risk analysis, and incident response safely.",
  },
];

export default function ToolsSection() {
  return (
    <section className="cyber-tools-section">
      <div className="cyber-tools-container">
        {tools.map((tool) => (
          <article className="cyber-tools-card" key={tool.number}>
            <span className="cyber-tools-number">{tool.number}</span>

            <div className="cyber-tools-content">
              <h3>{tool.title}</h3>
              <p>{tool.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
