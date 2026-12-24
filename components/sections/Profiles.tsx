import { Terminal } from "@/components/Terminal";

export function Profiles() {
  return (
    <section id="profiles"><Terminal>cat profiles.json</Terminal><div className="profile-copy"><h2>Reach out</h2><p>Use these links to connect, collaborate, or explore more work.</p><div className="profile-links"><span>⌖ <b>Indore</b></span><a href="mailto:kavitdesai212002@gmail.com">✉ <b>kavitdesai212002@gmail.com</b></a><a href="tel:+917909988170">⌕ <b>+917909988170</b></a><a href="https://kavit-desai.livefolio.me/">↗ <b>kavit-desai.livefolio.me/</b></a></div></div></section>
  );
}
