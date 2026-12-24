import { Terminal, Title } from "@/components/Terminal";

export function Summary() {
  return (
    <section id="about">
      <Terminal>cat summary.md <Title>Summary</Title></Terminal>
      <div className="summary-card"><div className="file-head"><span className="dots"><i/><i/><i/></span>summary.md</div><div className="summary-body"><div className="numbers">1<br/>2<br/>3</div><p>AI Engineer experienced in Generative AI, Machine Learning, NLP, enterprise automation, and scalable workflows. Skilled in RESTful APIs, event-driven architectures, cloudnative systems, and production-grade applications, reducing operational costs by 50%.</p></div></div>
    </section>
  );
}
