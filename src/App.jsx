import './App.css'

const stages = [
  ['Checkout', 'Pull code from GitHub'],
  ['Install', 'npm ci'],
  ['Test', 'Vitest + JUnit report'],
  ['Build Image', 'Multi-stage Dockerfile'],
  ['Push', 'Docker Hub'],
  ['Deploy', 'Container on port 8084'],
]

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <p className="tag">CI/CD Project</p>
        <h1>FABIHA</h1>
        <p className="sub">ID: 23fa-013-se &middot; Cloud Computing / DevOps</p>
        <p className="sub">React app built, tested and deployed automatically by Jenkins</p>
      </header>

      <section className="grid">
        {stages.map(([name, desc], i) => (
          <div className="card" key={name}>
            <span className="num">{i + 1}</span>
            <h2>{name}</h2>
            <p>{desc}</p>
          </div>
        ))}
      </section>

      <footer>Docker Hub: fabiha19/react-app</footer>
    </div>
  )
}
// final check
// check
