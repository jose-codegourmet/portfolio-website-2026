import type { Ref } from "react";
import type { Audience, ResumeData, ResumeEntry } from "@/data/resume";
import { Glyph } from "../ui/Glyph";
import type { Mode } from "./ResumeBuilder";

type Props = {
  ref?: Ref<HTMLDivElement>;
  data: ResumeData;
  mode: Mode;
  audience: Audience;
  on: Set<string>;
  headline: string;
  summary: string;
  photo: string | null;
  /** Upwork version: drop contact details and outbound links. */
  bare?: boolean;
};

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Entry({ e, graphic, bare }: { e: ResumeEntry; graphic: boolean; bare: boolean }) {
  return (
    <article className="rv-entry">
      <header className="rv-eh">
        <h3>
          {e.role} <span className="rv-org">· {e.org}</span>
        </h3>
        <span className="rv-when">{e.period}</span>
      </header>
      {e.meta ? <p className="rv-meta">{e.meta}</p> : null}
      <ul className="rv-bul">
        {e.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {graphic ? (
        <p className="rv-tags">
          {e.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
      ) : (
        <p className="rv-tech">
          <b>Technologies:</b> {e.tech.join(", ")}
        </p>
      )}
      {e.links?.length && !bare ? (
        <p className="rv-links">
          {e.links.map((l, i) => (
            <span key={l}>
              {i > 0 ? " · " : null}
              <a href={l}>{host(l)}</a>
            </span>
          ))}
        </p>
      ) : null}
    </article>
  );
}

/** The printable sheet. Graphic and recruiter modes share the content; CSS and a few wrappers differ. */
export function ResumeSheet({
  ref,
  data,
  mode,
  audience,
  on,
  headline,
  summary,
  photo,
  bare = false,
}: Props) {
  const graphic = mode === "graphic";
  const cut = data.name.lastIndexOf(" ");
  const [first, last] = [data.name.slice(0, cut), data.name.slice(cut + 1)];
  const employment = data.employment.filter((e) => on.has(e.id));
  const clients = data.clients.filter((e) => on.has(e.id));
  const projects = data.projects.filter((p) => on.has(p.id));
  const skills = data.skills.filter((k) => on.has(k.id));
  const contact = bare ? [] : data.contact.filter((c) => c.in.includes(audience));
  const paras = summary
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const profile =
    on.has("summary") && paras.length ? (
      <section className="rv-sec">
        <h2>Profile</h2>
        {paras.map((p) => (
          <p className="rv-sum" key={p}>
            {p}
          </p>
        ))}
      </section>
    ) : null;

  const experience = employment.length ? (
    <section className="rv-sec">
      <h2>Experience</h2>
      {employment.map((e) => (
        <Entry key={e.id} e={e} graphic={graphic} bare={bare} />
      ))}
    </section>
  ) : null;

  const clientWork = clients.length ? (
    <section className="rv-sec">
      <h2>{employment.length ? "Independent & Client Work" : "Experience"}</h2>
      {clients.map((e) => (
        <Entry key={e.id} e={e} graphic={graphic} bare={bare} />
      ))}
    </section>
  ) : null;

  const projectList = projects.length ? (
    <section className="rv-sec">
      <h2>Selected Projects</h2>
      <div className="rv-projects">
        {projects.map((p) => (
          <article className="rv-proj" key={p.id}>
            {graphic ? (
              // biome-ignore lint/performance/noImgElement: print layout, fixed-size thumbnail
              <img src={`/case/${p.id}/t.webp`} alt="" loading="eager" />
            ) : null}
            <div>
              <h3>
                {p.title} <span className="rv-org">· {p.role}</span>
              </h3>
              <p className="rv-meta">{p.category}</p>
              <p className="rv-blurb">{p.blurb}</p>
              <p className="rv-tech">
                {graphic ? null : <b>Stack: </b>}
                {p.stack.join(graphic ? " · " : ", ")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  ) : null;

  const other = on.has(data.other.id) ? (
    <section className="rv-sec">
      <h2>Other Engagements</h2>
      <ul className="rv-bul rv-other">
        {data.other.items.map(([name, what]) => (
          <li key={name}>
            <b>{name}:</b> {what}
          </li>
        ))}
      </ul>
    </section>
  ) : null;

  const skillList = skills.length ? (
    <section className="rv-sec rv-skills">
      <h2>Skills</h2>
      {skills.map((k) =>
        graphic ? (
          <div className="rv-skill" key={k.id}>
            <h3>{k.group}</h3>
            <p className="rv-tags">
              {k.items.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </p>
          </div>
        ) : (
          <p className="rv-tech" key={k.id}>
            <b>{k.group}:</b> {k.items.join(", ")}
          </p>
        ),
      )}
    </section>
  ) : null;

  const education = on.has("education") ? (
    <section className="rv-sec">
      <h2>Education</h2>
      <p className="rv-edu">
        <b>{data.education.degree}</b>
        <br />
        {data.education.school}
        {graphic ? <br /> : ", "}
        {data.education.place}
      </p>
    </section>
  ) : null;

  if (!graphic) {
    return (
      <div className="rv rv-recruiter" ref={ref}>
        <header className="rv-head">
          <h1>{data.name}</h1>
          <p className="rv-headline">{headline}</p>
          <p className="rv-contact">
            <span>{data.location}</span>
            {contact.map((c) => (
              <span key={c.label}>
                {" | "}
                <a href={c.href}>{c.text}</a>
              </span>
            ))}
          </p>
        </header>
        {profile}
        {skillList}
        {experience}
        {clientWork}
        {projectList}
        {other}
        {education}
      </div>
    );
  }

  return (
    <div className="rv rv-graphic" ref={ref}>
      <header className="rv-head">
        <div className="rv-id">
          {photo ? (
            <span className="rv-photo">
              {/* biome-ignore lint/performance/noImgElement: print layout, fixed-size headshot */}
              <img src={photo} alt="" />
            </span>
          ) : null}
          <div>
            <h1>
              <span>{first}</span> <span className="rv-last">{last}</span>
            </h1>
            <p className="rv-headline">{headline}</p>
          </div>
          <div className="rv-glyphs" aria-hidden="true">
            <Glyph name="spark" />
            <Glyph name="spark" />
            <Glyph name="spark" />
            <Glyph name="spark" />
            <Glyph name="spark" />
          </div>
        </div>
      </header>
      <div className="rv-cols">
        <div className="rv-main">
          {profile}
          {experience}
          {clientWork}
          {projectList}
          {other}
        </div>
        <aside className="rv-side">
          <section className="rv-sec">
            <h2>{bare ? "Location" : "Contact"}</h2>
            <dl className="rv-dl">
              <div>
                {bare ? null : <dt>Location</dt>}
                <dd>{data.location}</dd>
              </div>
              {contact.map((c) => (
                <div key={c.label}>
                  <dt>{c.label}</dt>
                  <dd>
                    <a href={c.href}>{c.text}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          {skillList}
          {education}
        </aside>
      </div>
    </div>
  );
}
