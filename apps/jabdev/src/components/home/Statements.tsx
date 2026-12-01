import { Emo } from "../ui/Glyph";

export function StateSection() {
  return (
    <section className="sec state x" aria-labelledby="state-h">
      <div className="wrap">
        <h2 className="disp" id="state-h">
          <span className="ln">
            <span className="num">10</span> years. <Emo e="23f3" />
          </span>
          <span className="ln">
            <span className="num">20</span> shipped <Emo e="1f4e6" />
          </span>
          <span className="ln">
            projects<span className="sig">.</span> <Emo e="1f3c6" />
          </span>
        </h2>
        <p className="aside">
          Across fintech <Emo e="1f4b8" />, iGaming <Emo e="1f3b0" />, AI <Emo e="1f916" />, SaaS,
          commerce, healthcare, and hospitality. At SBX I worked while the team grew from roughly 7
          to 50 people <Emo e="1f4c8" />, building shared patterns as scope and headcount grew.
        </p>
      </div>
    </section>
  );
}
