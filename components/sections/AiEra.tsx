import { aiEra } from "@/content";
import { Reveal } from "@/components/ui/Reveal";

export function AiEra() {
  return (
    <section className="section-pad wrap" id="approach">
      <Reveal className="ai-era">
        <span className="eyebrow">{aiEra.eyebrow}</span>
        <h2 className="balance">
          {aiEra.heading.pre}
          <em>{aiEra.heading.em}</em>
          {aiEra.heading.post}
        </h2>
        <div className="cols">
          {aiEra.cols.map((c, i) => (
            <Reveal as="div" className="col" delay={i + 1} key={c.title}>
              <span className="n">{c.n}</span>
              <div className="divider" />
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
