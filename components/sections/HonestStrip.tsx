import { honestStrip } from "@/content";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Honest replacement for the export's fake client-logo marquee: a scrolling
 * strip of the *kinds of teams* we build for — no invented company names.
 */
export function HonestStrip() {
  const items = [...honestStrip.items, ...honestStrip.items]; // doubled for a seamless loop

  return (
    <section aria-label={honestStrip.label} style={{ paddingTop: "clamp(20px, 4vw, 48px)" }}>
      <Reveal as="div" className="wrap" style={{ textAlign: "center", marginBottom: 22 }}>
        <span className="eyebrow">{honestStrip.label}</span>
      </Reveal>
      <div className="marquee-wrap">
        <div className="marquee" aria-hidden="true">
          {items.map((item, i) => (
            <span className="logo-ph" key={i}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
