import { Expand } from "@/components/Expand";
import { Terminal, Title } from "@/components/Terminal";

export function Experience() {
  return (
    <section id="experience">
      <Terminal>tail -f career.log <Title>Experience</Title></Terminal>
      <article className="experience-row"><div><p className="date">Nov 2024 - Present</p><p className="meta">| role @ company</p></div><div><h3>System Engineer @ Tata Consultancy Services</h3><p className="host">host: <span>Indore, India</span></p><ul><li>Led a team of trainees in developing an enterprise-level RAG architecture and application to reduce manual monitoring effort.</li><li>Engineered internal AI-powered NLP agents for invoice and goods receipt processing, reducing manual effort by ~50%.</li><li>Enhanced the internal hiring platform, integrating MCP servers and reducing operational effort by ~65%.</li><li>Developed a automation pipelines to streamline desktop file operations for financial documents.</li></ul><Expand>{null}</Expand></div></article>
      <article className="experience-row"><div><p className="date">May 2024 - Nov 2024</p><p className="meta">| role @ company</p></div><div><h3>Full Stack Developer @ Progshee Technologies</h3><p className="host">host: <span>Indore, India</span></p><ul><li>Mentored junior developer interns and accelerated project delivery to meet business objectives.</li><li>Built and maintained client-facing web applications using the MERN stack.</li><li>Leveraged hands-on experience in Next.js, Tailwind CSS, and AI-assisted tools to enhance development efficiency</li></ul></div></article>
    </section>
  );
}
