import DotGrid from './components/DotGrid'
import MarketPositioning from './components/MarketPositioning'
import PyramidCircle from './components/PyramidCircle'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <section className="app__hero">
        <MarketPositioning />
      </section>

      <section className="app__pyramid">
        <DotGrid
          className="app__pyramid-bg"
          dotSize={5}
          gap={15}
          baseColor="#1e1e1c"
          activeColor="#4ade80"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
        <div className="app__pyramid-content">
          <PyramidCircle />
        </div>
      </section>
    </div>
  )
}
