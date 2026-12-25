import { Expand } from "@/components/Expand";
import { Icon } from "@/components/Icon";
import { ProjectPreview } from "@/components/ProjectPreview";
import { Terminal, Title } from "@/components/Terminal";

export function Projects() {
  return (
    <section id="work">
      <Terminal>ls -la ~/projects <Title>Project</Title></Terminal>
      <div className="project-grid">
        <article className="project-card"><div className="project-window"><div className="project-top"><span className="dots"><i/><i/><i/></span><span>./Community AI</span></div><ProjectPreview src="https://pub-35c5190d26064278be47dc79749fcb43.r2.dev/users/78a9f5dd-52bd-4b22-baf9-20349ad72b1f/projects/d8d71343-588f-4ccf-bbaa-175d3e48b999/e6c9e12b-d8c9-4bc6-9878-8c9bdfad3692.png" alt="Community AI"/></div><div className="project-content"><h3>Community AI</h3><p>Developed an AI-powered RAG-based conversational agent that retrieves relevant information from organizational documents using embeddings, semantic search, vector databases, and LLM-powered response generation for accurate, context-aware responses. <span className="link-word">Link</span></p><Expand>{null}</Expand><div className="tags">{[["Openai API","openai"],["FastAPI","fastapi"],["LangChain","langchain"],["Next.js","nextdotjs"]].map(([n,i])=><span key={n}><Icon name={i}/>{n}</span>)}</div><div className="project-links"><a href="https://community-ui-rose.vercel.app/">↗ Live Demo</a><a href="https://github.com/Kavit2102/community-ui">⌘ Source</a></div></div></article>
        <article className="project-card"><div className="project-window"><div className="project-top"><span className="dots"><i/><i/><i/></span><span>./FinDoc AI</span></div><div className="placeholder-preview"><span>▧ FinDoc AI — preview unavailable</span></div></div><div className="project-content"><h3>FinDoc AI</h3><p>Developed an internal AI-powered document intelligence solution using LLM-powered workflows for automated extraction, analysis, and validation of financial documents, including invoices, goods receipts, and purchase orders.</p><div className="tags">{[["React","react"],["Express","express"],["Azure AI","azure"],["Model Context Protocol",""],["Openai API","openai"]].map(([n,i])=><span key={n}>{i?<Icon name={i}/>:<b>ϟ</b>}{n}</span>)}</div></div></article>
      </div>
    </section>
  );
}
