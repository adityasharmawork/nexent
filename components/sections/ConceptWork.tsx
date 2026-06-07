import { conceptWork } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { StoreMock, DashMock } from "./ConceptMocks";

/**
 * Honest "proof of work" while the client portfolio is still private: one or
 * two concept builds, each clearly tagged "Concept," held to production standard.
 */
export function ConceptWork() {
  return (
    <section className="section-pad wrap" id="work">
      <Reveal className="sec-head">
        <span className="eyebrow">{conceptWork.eyebrow}</span>
        <h2 className="balance">{conceptWork.heading}</h2>
        <p>{conceptWork.sub}</p>
      </Reveal>

      <div className="concept-grid">
        {conceptWork.items.map((c, i) => (
          <Reveal as="article" className="concept" delay={i + 1} key={c.title}>
            <BrowserMockup url={c.url}>
              <div className="pane">{c.mock === "store" ? <StoreMock /> : <DashMock />}</div>
            </BrowserMockup>
            <div className="concept-meta">
              <div>
                <span className="for">{c.audience}</span>
                <h3>{c.title}</h3>
              </div>
              <span className="tag">{c.tag}</span>
            </div>
            <p>{c.desc}</p>
            <div className="chips">
              {c.chips.map((ch) => (
                <span key={ch}>{ch}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
