import { ownership } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { Check } from "@/components/ui/icons";

export function YouBringWeOwn() {
  return (
    <section className="section-pad wrap" id="process">
      <Reveal className="sec-head">
        <span className="eyebrow">{ownership.eyebrow}</span>
        <h2 className="balance">{ownership.heading}</h2>
        <p>{ownership.sub}</p>
      </Reveal>

      <div className="duo" style={{ alignItems: "stretch" }}>
        {ownership.cards.map((card, i) => (
          <GlowCard key={card.title} delay={i + 1} className={card.muted ? "muted" : undefined}>
            <span className="tag">{card.tag}</span>
            <h3>{card.title}</h3>
            <ul style={{ marginTop: 28 }}>
              {card.items.map((it) => (
                <li key={it}>
                  <Check aria-hidden="true" /> {it}
                </li>
              ))}
            </ul>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
