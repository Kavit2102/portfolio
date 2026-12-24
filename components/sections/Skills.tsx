import { Icon } from "@/components/Icon";
import { Terminal, Title } from "@/components/Terminal";
import { skills } from "@/utils/portfolioData";

export function Skills() {
  return (
    <section className="skills">
      <Terminal>cat package.json | jq '.dependencies' <Title>Skills</Title></Terminal>
      <div className="skill-grid">{skills.map(([category, items]) => <div className="skill-group" key={category}><p>~/{category}</p><div>{items.map(([label, icon]) => <span className="skill" key={label}><Icon name={icon}/>{label}</span>)}</div></div>)}</div>
    </section>
  );
}
