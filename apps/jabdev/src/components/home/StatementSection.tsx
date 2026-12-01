import { WorkQuote } from "./WorkQuote";

/** The kinetic "I build what I notice…" statement, right after the hero. */
export function StatementSection() {
  return (
    <section className="sec x statement" id="statement" aria-labelledby="statement-h">
      {/* full width: the statement is pinned edge to edge */}
      <WorkQuote />
    </section>
  );
}
