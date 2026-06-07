/* Striking-but-honest CSS/DOM mockups shown inside the "Concept" windows.
   Sample data only — clearly framed as concept work, never as real metrics. */

export function StoreMock() {
  return (
    <div className="mock-store">
      <div className="banner">Bakehouse — order ahead</div>
      <div className="items">
        {Array.from({ length: 3 }).map((_, i) => (
          <div className="item" key={i}>
            <div className="thumb" />
            <div className="cap">
              <span className="l1" />
              <span className="l2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashMock() {
  const bars = [40, 62, 48, 75, 58, 82, 70];
  return (
    <div className="mock-dash">
      <div className="stat">
        <div className="ml">MRR</div>
        <div className="mv">$24.8k</div>
      </div>
      <div className="stat">
        <div className="ml">Active</div>
        <div className="mv">1,902</div>
      </div>
      <div className="stat">
        <div className="ml">Churn</div>
        <div className="mv">1.4%</div>
      </div>
      <div className="mock-bars">
        {bars.map((h, i) => (
          <i key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
