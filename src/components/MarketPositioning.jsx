import './MarketPositioning.css'

const quadrantOne = [
  {
    id: 'wise',
    name: 'Wise',
    note: '(e-FIRC on request, per-certificate fee)',
    slot: 'wise',
  },
  {
    id: 'payoneer',
    name: 'Payoneer',
    note: '(FIRC per transaction, no tax layer)',
    slot: 'payoneer',
  },
  {
    id: 'skydo',
    name: 'Skydo',
    note: '(instant FIRA + eBRC, stops at documentation)',
    slot: 'skydo',
  },
]

const otherCompetitors = [
  {
    id: 'diy',
    name: 'DIY',
    note: '— bank, Excel, accountant, ad hoc',
    x: 12,
    y: 62,
  },
  {
    id: 'ca',
    name: 'Traditional CA firm',
    note: '(full tax + filing, fully manual)',
    x: 62,
    y: 62,
  },
]

function Competitor({ name, note, x, y, slot }) {
  return (
    <div
      className={`positioning__competitor${slot ? ` positioning__competitor--${slot}` : ''}`}
      style={x != null ? { left: `${x}%`, top: `${y}%` } : undefined}
    >
      <span className="positioning__competitor-dot" aria-hidden="true" />
      <div className="positioning__competitor-copy">
        <span className="positioning__competitor-name">{name}</span>
        <span className="positioning__competitor-note">{note}</span>
      </div>
    </div>
  )
}

export default function MarketPositioning() {
  return (
    <section className="positioning">
      <div className="positioning__container">
        <p className="positioning__eyebrow">Market positioning</p>
        <h1 className="positioning__headline">
          Everyone else&apos;s compliance job ends at the receipt.
        </h1>

        <div className="positioning__content">
          <div className="positioning__chart-area">
            <div className="positioning__plot">
              <svg
                className="positioning__grid"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line x1="50" y1="0" x2="50" y2="100" className="positioning__grid-line" vectorEffect="non-scaling-stroke" />
                <line x1="0" y1="50" x2="100" y2="50" className="positioning__grid-line" vectorEffect="non-scaling-stroke" />
                <polygon points="50,0 46,7 54,7" className="positioning__grid-arrow" />
                <polygon points="100,50 93,46 93,54" className="positioning__grid-arrow" />
              </svg>

              <span className="positioning__axis positioning__axis--y-top">
                Real-time /<br />automated
              </span>
              <span className="positioning__axis positioning__axis--y-bottom">
                Manual /<br />human-dependent
              </span>
              <span className="positioning__axis positioning__axis--x-left">
                Proof of<br />payment only
              </span>
              <span className="positioning__axis positioning__axis--x-right">
                Full compliance<br />+ tax, covered
              </span>

              <div className="positioning__quadrant-one">
                {quadrantOne.map((item) => (
                  <Competitor key={item.id} {...item} />
                ))}
              </div>

              {otherCompetitors.map((item) => (
                <Competitor key={item.id} {...item} />
              ))}

              <div className="positioning__lumeo">
                <span className="positioning__lumeo-dot" aria-hidden="true" />
                <p className="positioning__lumeo-label">
                  <span className="positioning__lumeo-name">LUMEO —</span>
                  <span className="positioning__lumeo-sub">the open quadrant</span>
                </p>
              </div>
            </div>
          </div>

          <aside className="positioning__panel">
            <h2 className="positioning__panel-title">The open quadrant</h2>
            <p className="positioning__panel-lead">
              Auto FIRA → reconcile → tax calc → ITR-4 prefill → yield. Unoccupied.
            </p>
            <p className="positioning__panel-body">
              Exactly where every payments app stops, and every CA firm slows down.
            </p>
          </aside>
        </div>
      </div>

      <div className="positioning__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <span className="positioning__scroll-line" />
      </div>
    </section>
  )
}
