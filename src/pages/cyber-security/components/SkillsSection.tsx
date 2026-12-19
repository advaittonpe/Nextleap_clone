
import "./SkillsSection.css";

const skills = [
  {
    number: "01",
    title: "Ethical Hacking & Network Security",
    description:
      "Learn ethical hacking techniques, network security fundamentals, penetration testing basics, and vulnerability assessment to identify and secure digital systems.",
  },
  {
    number: "02",
    title: "Threat Detection & Incident Response",
    description:
      "Develop practical skills in threat detection, security monitoring, incident response, and Security Operations Centre (SOC) processes used by modern organisations.",
  },
  {
    number: "03",
    title: "Risk Management & Information Security",
    description:
      "Understand cyber security best practices, risk management, information security principles, and defensive strategies to protect organisations from evolving cyber threats.",
  },
];

export default function SkillsSection() {
  return (
    <section className="cyber-skills-section">
      <div className="cyber-skills-container">

        <div className="cyber-skills-header">
          <div className="cyber-skills-heading">
            <span className="cyber-skills-label">
              SKILLS YOU'LL LEARN
            </span>

            <h2>
              Develop Practical Cyber
              <br />
              Security Skills
            </h2>
          </div>

          <p className="cyber-skills-intro">
            Gain hands-on cyber security expertise through practical
            labs, real-world attack simulations, and industry-standard
            security tools. Learn how to identify vulnerabilities,
            defend systems, and respond confidently to modern cyber
            threats.
          </p>
        </div>

        <div className="cyber-skills-timeline">
          <div className="cyber-skills-line" />

          {skills.map((skill) => (
            <div className="cyber-skills-item" key={skill.number}>
              <div className="cyber-skills-number">
                {skill.number}
              </div>

              <div className="cyber-skills-details">
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
