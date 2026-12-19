import { useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "../home/components/Footer";
import "./EnglishCourse.css";

const syllabus = [
  { level: "A1–A2", title: "Foundation", duration: "~2 months", topics: ["Basic grammar and tenses", "Everyday vocabulary", "Forming correct sentences", "Pronunciation basics", "Simple conversations", "Listening practice"], outcome: "Speak in simple, correct sentences about yourself and daily life." },
  { level: "B1", title: "Spoken English", duration: "~2 months", topics: ["Daily conversations and small talk", "Thinking in English", "Phone calls", "Common mistakes and how to fix them", "Fluency drills", "Storytelling"], outcome: "Hold conversations without translating in your head." },
  { level: "B2", title: "Professional English", duration: "~2 months", topics: ["Job interviews and self-introduction", "Group discussions", "Presentations", "Meetings and client calls", "Email writing", "Polite and formal English"], outcome: "Communicate clearly and confidently at work and in interviews." },
  { level: "C1", title: "Advanced English", duration: "~3 months", topics: ["Clear, neutral pronunciation", "Persuasion and negotiation", "Leadership communication", "Debates", "Advanced vocabulary and idioms", "Report writing"], outcome: "Speak fluently and naturally in any professional situation." },
  { level: "Exam", title: "IELTS / PTE prep", duration: "~6–8 weeks", topics: ["Test format and scoring", "Reading strategies", "Listening practice", "Writing tasks with feedback", "Speaking test practice", "Full mock tests"], outcome: "Go into the exam knowing the format, with a clear plan for your target score." },
];
const audiences = [
  { tag: "STUDENTS", title: "College students & freshers", description: "Self-introduction, group discussions and campus placement interviews." },
  { tag: "PROFESSIONALS", title: "Working professionals", description: "Meetings, presentations, emails and client calls without hesitation." },
  { tag: "ABROAD", title: "Going abroad", description: "IELTS or PTE preparation for study, work or migration." },
  { tag: "DAILY LIFE", title: "Anyone who hesitates", description: "For people who understand English but freeze when they have to speak." },
];
const exams = [
  { title: "IELTS Academic", tag: "For university study", description: "For admission to universities abroad. Tests reading, writing, listening and speaking." },
  { title: "IELTS General Training", tag: "For work and migration", description: "For work visas and permanent residence applications in many countries." },
  { title: "PTE Academic", tag: "Computer-based", description: "A fully computer-based English test, widely accepted for study and visas." },
  { title: "Interview English", tag: "No exam", description: "Job interview, group discussion and workplace communication practice." },
];
const batches = [
  { title: "Weekday morning", tag: "Mon–Fri · before work or college", description: "Steady progress with short daily classes." },
  { title: "Weekday evening", tag: "Mon–Fri · after office hours", description: "Popular with working professionals." },
  { title: "Weekend", tag: "Sat–Sun · longer classes", description: "For busy weekdays and college students." },
  { title: "Fast-track & one-to-one", tag: "Flexible timings", description: "For a visa, job or exam deadline." },
];
const steps = [
  { number: "1", title: "Book a free demo", description: "Fill the form or WhatsApp us with your goal." },
  { number: "2", title: "Take the level test", description: "A short free test tells us where you should start, so you do not repeat what you know." },
  { number: "3", title: "Join your batch", description: "Live classes with speaking, listening, reading, writing and homework." },
  { number: "4", title: "Reach your goal", description: "Mock tests and feedback before your exam, interview or move." },
];
const faqs = [
  { question: "Can I join if my grammar is weak?", answer: "Yes. You can start from the foundation level. We begin with basic grammar, sentence formation and everyday vocabulary, then gradually build your speaking confidence." },
  { question: "Will I stop hesitating when I speak?", answer: "The course includes speaking practice in every class, fluency drills and guided conversations to help you become more comfortable speaking English." },
  { question: "Are classes explained in Hindi?", answer: "Our trainer can help clarify concepts when needed. The focus of the classes is to build your ability to understand and communicate in English." },
  { question: "IELTS or PTE: which should I take?", answer: "It depends on the university, employer or visa requirement. Check which test and score are accepted for your purpose before booking. Our team can help you understand the preparation options." },
  { question: "Do I get a certificate?", answer: "You receive a course completion certificate from NextLeap. IELTS and PTE scores are issued by their respective exam bodies; exam fees are paid separately." },
  { question: "What are the batch timings?", answer: "We offer weekday morning, weekday evening and weekend batches. Fast-track and one-to-one options may also be available." },
  { question: "What if I miss a class?", answer: "Contact our team for information about recordings and support for missed classes." },
  { question: "Is the demo class free?", answer: "Yes. The demo class and level test are free. No payment is needed to book your demo." },
];

function EnglishCourse() {
  const { region = "in" } = useParams();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", goal: "Speak confidently", level: "Not sure", batch: "Evening" });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const scrollToDemo = () => document.getElementById("english-demo")?.scrollIntoView({ behavior: "smooth" });
  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setMessage(""); setSubmitting(true);
    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiBaseUrl}/api/demo-bookings`, {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include",
        body: JSON.stringify({ courseType: "LANGUAGE", name: form.name, email: form.email, phone: form.phone, language: "English", goal: form.goal, level: form.level, preferredBatch: form.batch }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to submit your request.");
      setMessage(data.message || "Your free English demo booking has been submitted successfully!");
      setForm({ name: "", phone: "", email: "", goal: "Speak confidently", level: "Not sure", batch: "Evening" });
    } catch (error) { setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again."); }
    finally { setSubmitting(false); }
  };

  return <><main className="english-course-page">
    <section className="english-hero"><div className="english-container">
      <div className="english-breadcrumb"><a href={`/${region}`}>Home</a><span>/</span><a href={`/${region}/languages`}>Language classes</a><span>/</span><span>English</span></div>
      <div className="english-hero-grid">
        <div className="english-hero-copy"><span className="english-eyebrow">LIVE ONLINE ENGLISH CLASSES · SPEAKING · IELTS · PTE</span><h1>Online Spoken<br />English Course</h1><p>Speak confidently at work, in interviews and abroad.</p>
          <div className="english-hero-actions"><button className="english-primary-btn" onClick={scrollToDemo}>Book a free English demo</button><a className="english-secondary-btn" href="#english-syllabus">See the syllabus</a></div>
          <div className="english-hero-points"><span>✓ Free level test</span><span>✓ Speaking in every class</span><span>✓ IELTS & PTE prep</span></div>
        </div>
        <form className="english-demo-card" id="english-demo" onSubmit={submit}><h2>Book a free English demo class</h2><p>Includes a free level test. No payment needed.</p>
          <label>Your name</label><input name="name" value={form.name} onChange={update} placeholder="Full name" required />
          <label>Mobile number</label><div className="english-phone"><span>+91</span><input name="phone" value={form.phone} onChange={update} placeholder="10-digit number" type="tel" pattern="[0-9]{10}" required /></div>
          <label>Email address</label><input name="email" value={form.email} onChange={update} placeholder="you@example.com" type="email" required />
          <div className="english-form-row"><div><label>Your goal</label><select name="goal" value={form.goal} onChange={update}><option>Speak confidently</option><option>Career</option><option>Study abroad</option><option>Immigration</option><option>Exam preparation</option><option>Personal learning</option></select></div><div><label>Level</label><select name="level" value={form.level} onChange={update}><option>Not sure</option><option>Beginner</option><option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option></select></div></div>
          <label>Preferred batch</label><select name="batch" value={form.batch} onChange={update}><option>Morning</option><option>Evening</option><option>Weekend</option><option>Flexible</option></select>
          <button className="english-submit-btn" type="submit" disabled={submitting}>{submitting ? "Please wait..." : "Book free demo"}</button>{message && <p className="english-form-message" role="status">{message}</p>}<small>We only use your details to contact you about this enquiry.</small>
        </form>
      </div>
    </div></section>
    <div className="english-feature-strip"><div className="english-container"><span>✓ Live classes with a trainer</span><span>✓ Small batches</span><span>✓ International CEFR levels</span><span>✓ Morning, evening & weekend</span><span>✓ Speaking practice every class</span></div></div>
    <section className="english-section"><div className="english-container"><span className="english-eyebrow">WHO IT'S FOR</span><h2>Why learners choose our English<br className="desktop-break" /> course</h2><div className="english-card-grid four">{audiences.map(x => <article className="english-info-card" key={x.tag}><span className="english-tag">{x.tag}</span><h3>{x.title}</h3><p>{x.description}</p></article>)}</div></div></section>
    <section className="english-section english-soft" id="english-syllabus"><div className="english-container"><span className="english-eyebrow">SYLLABUS</span><h2>What you'll learn at each level</h2><p className="english-section-intro">Start at your level and move up one step at a time. Durations are typical estimates and depend on your starting point and practice.</p><div className="english-syllabus-grid">{syllabus.map(x => <article className="english-syllabus-card" key={x.level}><div className="english-syllabus-heading"><div><span className="english-level">{x.level}</span><h3>{x.title}</h3></div><span className="english-duration">{x.duration}</span></div><ul>{x.topics.map(t => <li key={t}>{t}</li>)}</ul><p className="english-outcome"><strong>After this level:</strong> {x.outcome}</p></article>)}</div></div></section>
    <section className="english-section"><div className="english-container"><span className="english-eyebrow">EXAM PREPARATION</span><h2>Get ready for the English exam you<br className="desktop-break" /> need</h2><p className="english-section-intro">Check which test and score your university, employer or visa needs before you book. Exam fees are paid separately to the exam body.</p><div className="english-card-grid four">{exams.map(x => <article className="english-info-card" key={x.title}><h3>{x.title}</h3><strong className="english-blue-label">{x.tag}</strong><p>{x.description}</p></article>)}</div></div></section>
    <section className="english-section english-soft"><div className="english-container"><span className="english-eyebrow">BATCHES</span><h2>Learn around college or office hours</h2><div className="english-card-grid four">{batches.map(x => <article className="english-info-card" key={x.title}><h3>{x.title}</h3><strong className="english-blue-label">{x.tag}</strong><p>{x.description}</p></article>)}</div></div></section>
    <section className="english-section english-dark"><div className="english-container"><span className="english-eyebrow">HOW IT WORKS</span><h2>Getting started is simple</h2><div className="english-card-grid four">{steps.map(x => <article className="english-step-card" key={x.number}><span className="english-step-number">{x.number}</span><h3>{x.title}</h3><p>{x.description}</p></article>)}</div></div></section>
    <section className="english-section"><div className="english-container"><span className="english-eyebrow">FEES</span><h2>English course fees</h2><p className="english-section-intro">Pay one level at a time. Exam fees are paid separately to the exam body.</p><div className="english-fee-table-wrap"><table className="english-fee-table"><thead><tr><th>Level</th><th>Duration</th><th>Fee</th></tr></thead><tbody>{syllabus.map(x => <tr key={x.level}><td><strong>{x.level}</strong> · {x.title}</td><td>{x.duration}</td><td><button onClick={scrollToDemo}>Ask us</button></td></tr>)}</tbody></table></div><div className="english-fee-pills"><span>Free demo & level test</span><span>Pay per level</span><span>Recordings for missed classes</span></div></div></section>
    <section className="english-section english-soft"><div className="english-faq-container"><span className="english-eyebrow">FAQS</span><h2>English course questions</h2><div className="english-faq-list">{faqs.map((x,i) => <article className="english-faq-item" key={x.question}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}><span>{x.question}</span><span>{openFaq === i ? "⌄" : "▸"}</span></button>{openFaq === i && <p>{x.answer}</p>}</article>)}</div></div></section>
    <section className="english-section"><div className="english-container"><span className="english-eyebrow">OTHER LANGUAGES</span><h2>Explore our other language courses</h2><div className="english-card-grid three"><article className="english-info-card"><h3>French</h3><p>Canada PR, TEF and TCF Canada, DELF and DALF.</p><a href={`/${region}/languages/french`}>See the French course →</a></article><article className="english-info-card"><h3>German</h3><p>Jobs, study and visas, with Goethe exam prep.</p><a href={`/${region}/languages/german`}>See the German course →</a></article><article className="english-info-card"><h3>All languages</h3><p>Not sure which to pick? Compare courses by goal.</p><a href={`/${region}/languages`}>Compare courses →</a></article></div></div></section>
    <section className="english-bottom-cta"><div className="english-container"><div><h2>Start learning English this week</h2><p>Book a free live demo class and level test. No payment needed.</p></div><button onClick={scrollToDemo}>Book free demo</button></div></section>
  </main><Footer /></>;
}
export default EnglishCourse;
