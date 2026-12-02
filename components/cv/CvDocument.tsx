import type { Locale, SiteContent } from "@/content";
import { formatContributions } from "@/lib/format";

const css = `
@page { size: A4; margin: 0; }
header, footer, #conteudo ~ *, a[href="#conteudo"], [role="status"] { display: none !important; }
html, body { background: #fff !important; }
body::before { display: none !important; }
.cv { color: #0f172a; font-family: var(--font-inter), system-ui, sans-serif; font-size: 8.5pt; line-height: 1.42;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.cv-page { width: 210mm; height: 297mm; display: grid; grid-template-columns: 64mm 1fr; overflow: hidden; margin: 0 auto; background: #fff; break-after: page; }
.cv-page:last-child { break-after: auto; }
.cv-side { background: linear-gradient(180deg, #0b1224, #131c36); color: #dbe4f3; padding: 13mm 7mm 10mm 8mm; }
.cv-mono { width: 21mm; height: 21mm; border-radius: 6mm; display: grid; place-items: center; background: #2f5bff; color: #fff; font: 700 19pt var(--font-grotesk), sans-serif; margin-bottom: 7mm; }
.cv-side h3 { font: 600 8pt var(--font-grotesk), sans-serif; letter-spacing: 1.5pt; text-transform: uppercase; color: #7dd3fc; margin: 6mm 0 2.4mm; }
.cv-side h3:first-of-type { margin-top: 0; }
.cv-k { display: block; color: #93a3bf; font-size: 6.4pt; letter-spacing: .8pt; text-transform: uppercase; }
.cv-contact div { margin-bottom: 1.8mm; font-size: 7.9pt; }
.cv-contact a { color: #dbe4f3; text-decoration: none; white-space: nowrap; }
.cv-grp { margin-bottom: 2.4mm; } .cv-grp b { display: block; color: #fff; font-size: 7.6pt; margin-bottom: 1mm; }
.cv-chips { display: flex; flex-wrap: wrap; gap: 1mm; }
.cv-chips span { font-size: 6.9pt; padding: .5mm 1.7mm; border-radius: 1.4mm; background: rgba(255,255,255,.07); border: .2mm solid rgba(125,211,252,.22); }
.cv-side ul { list-style: none; padding: 0; margin: 0; } .cv-side li { font-size: 7.6pt; margin-bottom: 1.3mm; padding-left: 3mm; position: relative; }
.cv-side li::before { content: ""; position: absolute; left: 0; top: 1.5mm; width: 1.2mm; height: 1.2mm; border-radius: 50%; background: #b9f24a; }
.cv-main { padding: 13mm 11mm 9mm 9mm; }
.cv-name { font: 700 24pt/1.05 var(--font-grotesk), sans-serif; letter-spacing: -.6pt; }
.cv-name span { color: #2f5bff; }
.cv-role { font-size: 10pt; font-weight: 600; color: #334155; margin-top: 1.6mm; }
.cv-sum { margin-top: 4mm; font-size: 8.7pt; color: #334155; }
.cv-kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.4mm; margin: 5mm 0 1mm; }
.cv-kpi { border: .25mm solid #e2e8f0; border-left: .9mm solid #2f5bff; border-radius: 2.4mm; padding: 2.4mm; }
.cv-kpi b { font: 700 14pt var(--font-grotesk), sans-serif; display: block; } .cv-kpi span { font-size: 6.7pt; color: #64748b; display: block; margin-top: .8mm; }
.cv h2 { font: 600 10pt var(--font-grotesk), sans-serif; letter-spacing: 1.3pt; text-transform: uppercase; color: #2f5bff; margin: 5mm 0 2.4mm; }
.cv-job { margin-bottom: 3.4mm; break-inside: avoid; }
.cv-jh { display: flex; justify-content: space-between; gap: 3mm; } .cv-jt { font-size: 9.4pt; font-weight: 700; } .cv-jt span { color: #2f5bff; font-weight: 600; }
.cv-jd { font-size: 7.6pt; color: #64748b; white-space: nowrap; } .cv-jsub { font-size: 7.6pt; color: #64748b; margin: .4mm 0 1.2mm; }
.cv-job ul { padding-left: 3.6mm; margin: 0; list-style: disc; } .cv-job li::marker { color: #0ea5a4; } .cv-job li { margin-bottom: .9mm; color: #334155; }
.cv-stack { font-size: 7.1pt; color: #64748b; margin-top: .8mm; }
.cv-proj { display: grid; grid-template-columns: 1fr 1fr; gap: 2.6mm; }
.cv-pc { border: .25mm solid #e2e8f0; border-radius: 2.4mm; padding: 2.6mm 3mm; break-inside: avoid; }
.cv-pc small { display: block; font-size: 6.6pt; color: #0b7f7e; text-transform: uppercase; letter-spacing: .6pt; font-weight: 600; }
.cv-pc b { font-size: 8.8pt; } .cv-pc p { margin: 1mm 0 0; font-size: 7.7pt; color: #334155; } .cv-pc em { display: block; font-style: normal; margin-top: 1.2mm; font-size: 6.8pt; color: #64748b; }
@media screen { .cv { padding: 24px 0; background: #e5e7eb; } .cv-page { box-shadow: 0 10px 30px rgba(0,0,0,.15); margin-bottom: 24px; } }
`;

export function CvDocument({ content, locale, contributions }: { content: SiteContent; locale: Locale; contributions?: number }) {
  const { profile, contact, experience, stack, fundamentals, education, languages, metrics, cases, projects } = content;
  const pt = locale === "pt";
  const L = pt
    ? { contact: "Contato", edu: "Formação", skills: "Competências", skills2: "Competências (cont.)", fund: "Fundamentos", lang: "Idiomas", exp: "Experiência", exp2: "Experiência (cont.)", proj: "Projetos em destaque", phone: "Telefone", place: "Bahia, Brasil · remoto, híbrido ou presencial", local: "Local" }
    : { contact: "Contact", edu: "Education", skills: "Skills", skills2: "Skills (cont.)", fund: "Foundations", lang: "Languages", exp: "Experience", exp2: "Experience (cont.)", proj: "Selected projects", phone: "Phone", place: "Bahia, Brazil · remote, hybrid or on-site", local: "Location" };
  const kpis = metrics.map((m) => ({ ...m, value: m.source === "github" ? formatContributions(contributions, locale) : m.value }));
  const group = (g: SiteContent["stack"][number]) => (
    <div className="cv-grp" key={g.area}>
      <b>{g.area}</b>
      <div className="cv-chips">{g.items.map((i) => <span key={i.name}>{i.name}</span>)}</div>
    </div>
  );
  const job = (j: SiteContent["experience"][number]) => (
    <div className="cv-job" key={j.company}>
      <div className="cv-jh">
        <div className="cv-jt">{j.role} <span>· {j.company}</span></div>
        <div className="cv-jd">{j.period}</div>
      </div>
      <div className="cv-jsub">{j.place}</div>
      <ul>{j.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <div className="cv-stack">{j.stack.join(" · ")}</div>
    </div>
  );
  const cards = [
    ...cases.filter((c) => c.slug === "chat-interview").map((c) => ({ k: c.client, t: "Chat.Interview", d: c.solution, s: c.stack.join(" · ") })),
    ...projects.filter((p) => p.slug !== "chat-interview").map((p) => ({ k: p.kind, t: p.title, d: p.description, s: p.stack.join(" · ") })),
  ];

  return (
    <div className="cv">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="cv-page">
        <aside className="cv-side">
          <div className="cv-mono">TB</div>
          <h3>{L.contact}</h3>
          <div className="cv-contact">
            <div><span className="cv-k">{L.local}</span>{L.place}</div>
            <div><span className="cv-k">E-mail</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
            <div><span className="cv-k">{L.phone}</span><a href={`https://wa.me/${contact.whatsapp}`}>{contact.whatsappDisplay} · WhatsApp</a></div>
            <div><span className="cv-k">LinkedIn</span><a href={contact.linkedin}>linkedin.com/in/társis-barreto-59u59</a></div>
            <div><span className="cv-k">GitHub</span><a href={contact.github}>github.com/Tarsis59</a></div>
          </div>
          <h3>{L.edu}</h3>
          <div className="cv-contact"><div><b style={{ color: "#fff" }}>{education.degree}</b><br />{education.school} · {education.period}</div></div>
          <h3>{L.skills}</h3>
          {stack.slice(0, 4).map(group)}
        </aside>
        <main className="cv-main">
          <div className="cv-name">Társis Carvalho <span>Barreto</span></div>
          <div className="cv-role">{profile.title}</div>
          <p className="cv-sum">{profile.summary}</p>
          <div className="cv-kpis">
            {kpis.map((k) => (
              <div className="cv-kpi" key={k.id}><b>{k.value}</b><span>{k.label} {k.context}</span></div>
            ))}
          </div>
          <h2>{L.exp}</h2>
          {experience.slice(0, 2).map(job)}
        </main>
      </section>
      <section className="cv-page">
        <aside className="cv-side">
          <h3>{L.skills2}</h3>
          {stack.slice(4).map(group)}
          <h3>{L.fund}</h3>
          <ul>{fundamentals.map((f) => <li key={f.title}>{f.title}</li>)}</ul>
          <h3>{L.lang}</h3>
          <ul>{languages.map((l) => <li key={l}>{l}</li>)}</ul>
        </aside>
        <main className="cv-main">
          <h2 style={{ marginTop: 0 }}>{L.exp2}</h2>
          {experience.slice(2).map(job)}
          <h2>{L.proj}</h2>
          <div className="cv-proj">
            {cards.map((c) => (
              <div className="cv-pc" key={c.t}><small>{c.k}</small><b>{c.t}</b><p>{c.d}</p><em>{c.s}</em></div>
            ))}
          </div>
        </main>
      </section>
    </div>
  );
}
