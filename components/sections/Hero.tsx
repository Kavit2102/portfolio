import { prompt, Terminal } from "@/components/Terminal";

export function Hero() {
  return (
    <div className="wrap">
      <div className="window-label"><i /><i /><i /><span>~/portfolio</span></div>
      <header className="hero">
        <div className="hero-copy">
          <Terminal>whoami</Terminal>
          <h1>Kavit Desai</h1>
          <p className="role"><b>#</b> System Engineer | AI &amp; Full-Stack Developer</p>
          <p className="hero-prompt"><span>{prompt}</span> <i /></p>
        </div>

        <aside className="identity">

          <p className="identity-label">identity</p>

          <div className="identity-items"><span>Indore</span><a href="mailto:kavitdesai212002@gmail.com">kavitdesai212002@gmail.com</a>
            <a href="tel:+917909988170">+91&nbsp;7909988170</a>
            <a href="https://kavit-desai.livefolio.me/">Portfolio</a>
          </div>

          <div className="social"><a href="https://github.com/Kavit2102"><svg viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.4 11.4 0 0 1 12 8.1c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z" /></svg>GitHub</a>
            <a href="https://www.linkedin.com/in/kavit-desai-071232200/"><span className="linkedin-icon">in</span>LinkedIn</a>
          </div>
        </aside>
      </header>
      <nav><a href="#about">Summary</a><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#profiles">Profiles</a></nav>
    </div>
  );
}
``