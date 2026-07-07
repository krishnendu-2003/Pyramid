import DotGrid from './components/DotGrid'
import PyramidCircle from './components/PyramidCircle'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <DotGrid
        className="app__background"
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
      <main className="app__content">
        <PyramidCircle />
      </main>
    </div>
  )
}
