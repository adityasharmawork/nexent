import { contact } from "@/content";
import { siteConfig } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProjectForm } from "@/components/ui/ProjectForm";

/**
 * Final conversion section. Two paths, in one place: book a call (Cal.com)
 * for those who want to talk, or send project details via the inquiry form.
 */
export function Contact() {
  return (
    <section className="section-pad wrap" id="contact">
      <div className="contact-grid">
        <Reveal as="div" className="contact-aside">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="balance">{contact.heading}</h2>
          <p>{contact.sub}</p>
          <div className="call">
            <span className="or">{contact.callPrompt}</span>
            <MagneticButton href={siteConfig.calUrl} external magnetic size="lg" arrow>
              {contact.callCta}
            </MagneticButton>
            <span className="or">{contact.or}</span>
          </div>
        </Reveal>

        <Reveal as="div" delay={1}>
          <ProjectForm />
        </Reveal>
      </div>
    </section>
  );
}
