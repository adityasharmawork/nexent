import { whatWeBuild } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { Check } from "@/components/ui/icons";

export function WhatWeBuild() {
  return (
    <section className="section-pad wrap" id="what">
      <Reveal className="sec-head">
        <span className="eyebrow">{whatWeBuild.eyebrow}</span>
        <h2 className="balance">{whatWeBuild.heading}</h2>
        <p>{whatWeBuild.sub}</p>
      </Reveal>

      <div className="duo">
        {whatWeBuild.cards.map((card, i) => (
          <GlowCard key={card.title} delay={i + 1}>
            <span className="tag">{card.tag}</span>
            <h3>{card.title}</h3>
            {card.desc && <p>{card.desc}</p>}
            <ul>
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
