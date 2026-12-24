import type { ReactNode } from "react";

export function Expand({ children }: { children: ReactNode }) {
  return <details className="expand"><summary><span>Show more</span></summary><div>{children}</div></details>;
}
