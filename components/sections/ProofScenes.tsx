import { Check } from "@/components/ui/icons";

/* The five proof-stage "scenes" — pure server-rendered markup, passed into the
   client ProofStepper as props so this (larger) JSX stays out of the client bundle. */

export function IdeaScene() {
  return (
    <div className="idea-note">
      <p className="q">{"// the brief"}</p>
      <p className="scribble">
        &ldquo;A booking platform for our bakery — orders, pickup slots, and a{" "}
        <u>storefront that feels premium</u>.&rdquo;
      </p>
      <div className="idea-tags">
        <span>+ online ordering</span>
        <span>+ pickup scheduling</span>
        <span>+ payments</span>
        <span>+ brand identity</span>
      </div>
    </div>
  );
}

export function DesignScene() {
  return (
    <div className="board">
      <div className="blk accent" style={{ gridColumn: "1/6", gridRow: "1/4" }}>
        <span className="mini" />
      </div>
      <div className="blk" style={{ gridColumn: "6/13", gridRow: "1/2" }} />
      <div className="blk" style={{ gridColumn: "6/10", gridRow: "2/4" }}>
        <span className="mini" />
      </div>
      <div className="blk solid" style={{ gridColumn: "10/13", gridRow: "2/3" }} />
      <div className="blk" style={{ gridColumn: "10/13", gridRow: "3/4" }} />
      <div className="blk" style={{ gridColumn: "1/4", gridRow: "4/6" }}>
        <span className="mini" />
      </div>
      <div className="blk" style={{ gridColumn: "4/7", gridRow: "4/6" }}>
        <span className="mini" />
      </div>
      <div className="blk" style={{ gridColumn: "7/10", gridRow: "4/6" }}>
        <span className="mini" />
      </div>
      <div className="blk accent" style={{ gridColumn: "10/13", gridRow: "4/6" }} />
    </div>
  );
}

export function BuildScene() {
  return (
    <>
      <div className="code">
        <span className="ln">
          <span className="c">{"// storefront.tsx — production build"}</span>
        </span>
        <span className="ln">
          <span className="k">export function</span> <span className="s">Storefront</span>() {"{"}
        </span>
        <span className="ln">
          {"  "}
          <span className="k">const</span> orders = useOrders();
        </span>
        <span className="ln">
          {"  "}
          <span className="k">return</span> (
        </span>
        <span className="ln">
          {"    "}&lt;<span className="s">Layout</span> theme=<span className="k">&quot;bakehouse&quot;</span>&gt;
        </span>
        <span className="ln">
          {"      "}&lt;<span className="s">Storefront.Hero</span> /&gt;
        </span>
        <span className="ln">
          {"      "}&lt;<span className="s">PickupScheduler</span> slots={"{slots}"} /&gt;
        </span>
        <span className="ln">
          {"      "}&lt;<span className="s">Checkout</span> provider=<span className="k">&quot;stripe&quot;</span> /&gt;
        </span>
        <span className="ln">
          {"    "}&lt;/<span className="s">Layout</span>&gt;
        </span>
        <span className="ln">{"  );"}</span>
        <span className="ln">{"}"}</span>
      </div>
      <div className="build-meta">
        <span className="pill">
          <Check className="ok" /> Typed &amp; tested
        </span>
        <span className="pill">
          <Check className="ok" /> Accessible
        </span>
        <span className="pill">
          <Check className="ok" /> CI / CD
        </span>
      </div>
    </>
  );
}

export function LaunchScene() {
  return (
    <div className="launch">
      <div className="device">
        <div className="app">
          <div className="top">
            <span className="logo" />
            <span className="bar" style={{ width: 90 }} />
            <span className="bar" style={{ width: 40, marginLeft: "auto" }} />
          </div>
          <div className="body">
            <div className="hero-blk">
              <b>Bakehouse — order ahead</b>
            </div>
            <div className="cards">
              <span className="c2" />
              <span className="c2" />
              <span className="c2" />
            </div>
          </div>
        </div>
        <div className="live-badge">
          <i /> Live at bakehouse.app
        </div>
      </div>
    </div>
  );
}

export function GrowScene() {
  return (
    <div className="grow">
      <div className="kpis">
        <div className="kpi">
          <div className="l">Orders / wk</div>
          <div className="v">
            1,240<span className="up">↑ 38%</span>
          </div>
        </div>
        <div className="kpi">
          <div className="l">Uptime</div>
          <div className="v">99.9%</div>
        </div>
        <div className="kpi">
          <div className="l">Repeat rate</div>
          <div className="v">
            61%<span className="up">↑ 12%</span>
          </div>
        </div>
      </div>
      <div className="chart">
        <svg viewBox="0 0 400 120" preserveAspectRatio="none">
          <path
            className="area"
            d="M0,100 L40,92 L90,96 L140,74 L190,78 L240,52 L290,44 L340,26 L400,18 L400,120 L0,120 Z"
          />
          <path
            className="line"
            d="M0,100 L40,92 L90,96 L140,74 L190,78 L240,52 L290,44 L340,26 L400,18"
          />
        </svg>
      </div>
    </div>
  );
}
