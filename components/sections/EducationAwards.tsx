import { Terminal, Title } from "@/components/Terminal";

export function EducationAwards() {
  return (
    <>
      <section className="education"><Terminal>cat education.log <Title>Education</Title></Terminal><article className="education-row"><p className="date">Aug 2020 - Jun 2024</p><div><h3>Bachelor of Technology in Computer Science and Engineering</h3><p>Medi-Caps University</p></div></article></section>
      <section className="awards"><Terminal>cat ~/achievements.txt <Title>Awards &amp; Honors</Title></Terminal><article><span className="trophy">♜</span><p>Won Star Of the Month Award in TCS as AI Engineer</p></article><article><span className="trophy">♜</span><p>Won mentorship award in leading students community in the city</p><p className="date">Sep 2026</p></article></section>
    </>
  );
}
