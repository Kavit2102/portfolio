import type { ReactNode } from "react";

export const prompt = "PS C:\\portfolio>";

export function Terminal({ children }: { children: ReactNode }) {
  return <p className="terminal-line"><span>{prompt}</span>{children}</p>;
}

export function Title({ children }: { children: ReactNode }) {
  return <span className="section-title"># {children}</span>;
}
