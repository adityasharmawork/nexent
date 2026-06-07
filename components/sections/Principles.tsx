import { principles } from "@/content";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Honest trust signal in place of fabricated testimonials: the standard every
 * build is held to, plus a selectivity statement. id="voices" keeps the
 * footer/nav anchors meaningful.
 */
export function Principles() {
  const p = principles;
  return (
    <section className="section-pad wrap" id="voices">
      <Reveal className="sec-head">
        <span className="eyebrow">{p.eyebrow}</span>
        <h2 className="balance">{p.heading}</h2>
        <p>{p.sub}</p>
      </Reveal>

      <div className="principles">
        {p.items.map((it, i) => (
          <Reveal as="div" className="principle" delay={(i % 4) + 1} key={it.title}>
            <span className="n">{it.n}</span>
            <h4>{it.title}</h4>
            <p>{it.desc}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="selectivity">
        <div className="s-l">
          <span className="s-num">{p.selectivity.num}</span>
          <div>
            <div className="s-t">{p.selectivity.title}</div>
            <div className="s-d">{p.selectivity.desc}</div>
          </div>
        </div>
        <p>{p.selectivity.note}</p>
      </Reveal>
    </section>
  );
}
