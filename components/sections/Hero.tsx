import { hero } from "@/content";
import { siteConfig } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";
import { HeroReveal } from "@/components/ui/HeroReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BrowserMockup } from "@/components/ui/BrowserMockup";

export function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-grid">
        <div className="hero-lead">
          <Reveal as="span" className="eyebrow">
            {hero.eyebrow}
          </Reveal>
          <HeroReveal words={hero.headline} />
          <Reveal as="p" className="lede" delay={2}>
            {hero.lede}
          </Reveal>
          <Reveal className="hero-actions" delay={3}>
            <MagneticButton href={siteConfig.calUrl} external magnetic size="lg" arrow>
              {hero.primary}
            </MagneticButton>
            <MagneticButton href="#proof" variant="ghost" size="lg">
              {hero.secondary}
            </MagneticButton>
          </Reveal>
        </div>

        <Reveal className="hero-window" delay={2}>
          <BrowserMockup url={hero.windowUrl}>
            <div className="pane">
              <span className="chip">
                <i /> {hero.windowChip}
              </span>
              <div className="row">
                <div className="ph tall">
                  <span>product shot</span>
                </div>
                <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                  <div className="bar" />
                  <div className="bar w70" />
                  <div className="ph" style={{ height: 60 }}>
                    <span>module</span>
                  </div>
                  <div className="bar w40" />
                </div>
              </div>
              <div className="row">
                <div className="ph" style={{ height: 70 }}>
                  <span>metrics</span>
                </div>
                <div className="ph" style={{ height: 70 }}>
                  <span>activity</span>
                </div>
              </div>
            </div>
          </BrowserMockup>
        </Reveal>
      </div>
    </section>
  );
}
