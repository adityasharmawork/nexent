import { proof } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { ProofStepper } from "./ProofStepper";
import {
  IdeaScene,
  DesignScene,
  BuildScene,
  LaunchScene,
  GrowScene,
} from "./ProofScenes";

/**
 * The centerpiece "proof" section. Heading + the interactive stepper. Scenes
 * are built here (server) and handed to the client stepper as props, so their
 * markup never ships to the browser — only the stepper's small state machine does.
 */
export function ProofSection() {
  const scenes = [
    <IdeaScene key="idea" />,
    <DesignScene key="design" />,
    <BuildScene key="build" />,
    <LaunchScene key="launch" />,
    <GrowScene key="grow" />,
  ];

  return (
    <section className="proof section-pad" id="proof">
      <div className="wrap">
        <div className="proof-head">
          <Reveal>
            <span className="eyebrow">{proof.eyebrow}</span>
            <h2 className="balance">{proof.heading}</h2>
          </Reveal>
          <Reveal as="p" delay={1}>
            {proof.sub}
          </Reveal>
        </div>
        <Reveal delay={1}>
          <ProofStepper scenes={scenes} />
        </Reveal>
      </div>
    </section>
  );
}
