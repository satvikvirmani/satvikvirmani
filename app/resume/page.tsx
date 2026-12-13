import Image from "next/image";
import type { Metadata } from "next";
import { EXPERIENCE } from "@/app/data/site";

export const metadata: Metadata = { title: "Resume | Satvik Virmani" };

const DETAIL: Record<string, string[]> = {
  "Wells Fargo": [
    "Implemented log monitoring and analysis using Splunk Enterprise and Grafana, resulting in a 30% reduction in mean time to resolution (MTTR) for critical incidents.",
    "Diagnosed and traced high-impact anomalies and exceptions by developing alerting pipelines with SPL and regex, leading to faster detection of infrastructure issues and improved alert accuracy.",
  ],
  "MeitY, Govt. of India": [
    "Designed deep learning models for crop health assessment, achieving 94% accuracy in yield prediction using drone imagery.",
    "Applied advanced image preprocessing, feature extraction, and data cleaning techniques to enhance model performance and scalability.",
  ],
  Birlasoft: [
    "Managed system administration tasks to streamline incident identification, tracking, and resolution, improving operational efficiency by 25%.",
    "Implemented structured change management protocols, reducing unplanned service disruptions and increasing system uptime.",
  ],
};

const WHEN: Record<string, string> = {
  "Wells Fargo": "June 2025 – August 2025",
  "MeitY, Govt. of India": "August 2024 – May 2025",
  Birlasoft: "June 2024 – July 2024",
};

const SKILLS: { group: string; icons?: [string, string][]; words?: string[] }[] = [
  { group: "Languages", icons: [["languages/python", "Python"], ["languages/cpp", "C++"], ["languages/c", "C"], ["languages/js", "JavaScript"], ["languages/java", "Java"], ["languages/ts", "TypeScript"]] },
  {
    group: "Machine learning",
    words: ["Regressions", "Neural networks", "Convolutional neural networks"],
    icons: [["ml/numpy", "NumPy"], ["ml/tensorflow", "TensorFlow"], ["ml/pytorch", "PyTorch"], ["ml/pandas", "pandas"], ["ml/matplotlib", "Matplotlib"], ["ml/jupyter", "Jupyter"], ["ml/kaggle", "Kaggle"]],
  },
  { group: "Web", icons: [["webd/nextjs", "Next.js"], ["webd/reactjs", "React"], ["webd/html", "HTML"], ["webd/css", "CSS"], ["webd/flask", "Flask"], ["webd/fastapi", "FastAPI"], ["webd/sass", "Sass"], ["webd/tailwind", "Tailwind"]] },
  { group: "Databases", icons: [["db/postgresql", "PostgreSQL"], ["db/mysql", "MySQL"], ["db/mongodb", "MongoDB"]] },
  { group: "Cloud", icons: [["cloud/firebase", "Firebase"], ["cloud/googlecloud", "Google Cloud"], ["cloud/splunk", "Splunk"]] },
  { group: "Tools", icons: [["tools/git", "Git"], ["tools/grafana", "Grafana"], ["tools/linux", "Linux"], ["tools/postman", "Postman"]] },
  { group: "Coursework", words: ["Operating Systems", "Data Structures", "Design & Analysis of Algorithms", "OOP", "Databases", "Internet of Things", "Discrete Mathematics", "Computer Networks", "AI & Soft Computing"] },
  { group: "Soft skills", words: ["Leadership", "Project Management", "Problem-Solving", "Critical Thinking", "Time Management"] },
];

export default function Resume() {
  return (
    <section data-chapter="page" className="chapter page resume">
      <header className="chapter__head">
        <span className="mono">CURRICULUM VITAE</span>
        <h1 className="display h-xl">Resume.</h1>
        <a href="/assets/resume/resumev1.docx" download className="btn">Download resume ↓</a>
      </header>

      <h2 className="mono resume__h">Experience</h2>
      <div className="resume__list">
        {EXPERIENCE.filter((e) => DETAIL[e.org]).map((e) => (
          <details key={e.org} className="card" open>
            <summary>
              <b className="display">{e.role}</b>
              <span>{e.org}</span>
              <span className="mono">{WHEN[e.org]}</span>
            </summary>
            <ul>
              {DETAIL[e.org].map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      <h2 className="mono resume__h">Education</h2>
      <div className="resume__list">
        <div className="card">
          <b className="display">National Institute of Technology, Kurukshetra</b>
          <span>B.Tech in Computer Engineering · CGPA 9.08</span>
          <span className="mono">November 2022 – present</span>
        </div>
        <div className="card">
          <b className="display">Indian Public School, Jagadhri</b>
          <span>Senior secondary · 94%</span>
          <span className="mono">April 2020 – March 2022</span>
        </div>
      </div>

      <h2 className="mono resume__h">Skills</h2>
      <div className="skills">
        {SKILLS.map((s) => (
          <div key={s.group} className="card">
            <span className="mono">{s.group}</span>
            <ul className="chips">
              {s.icons?.map(([src, label]) => (
                <li key={src} className="chip chip--icon mono">
                  <Image src={`/assets/icons/${src}.svg`} alt="" width={18} height={18} />
                  {label}
                </li>
              ))}
              {s.words?.map((w) => (
                <li key={w} className="chip mono">{w}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
