import './App.css'

const polyglotLogos = [
  { name: 'Rust', src: 'https://cdn.simpleicons.org/rust' },
  { name: 'C', src: 'https://cdn.simpleicons.org/c' },
  { name: 'C++', src: 'https://cdn.simpleicons.org/cplusplus' },
  { name: 'Go', src: 'https://cdn.simpleicons.org/go' },
  { name: 'JavaScript', src: 'https://cdn.simpleicons.org/javascript' },
  { name: 'TypeScript', src: 'https://cdn.simpleicons.org/typescript' },
  { name: 'Python', src: 'https://cdn.simpleicons.org/python' },
  { name: 'Ruby', src: 'https://cdn.simpleicons.org/ruby' },
  { name: 'C#', src: 'https://cdn.simpleicons.org/csharp' },
  { name: 'Java', src: 'https://cdn.simpleicons.org/openjdk' },
  { name: 'Swift', src: 'https://cdn.simpleicons.org/swift' },
  { name: 'Kotlin', src: 'https://cdn.simpleicons.org/kotlin' },
  { name: 'Zig', src: 'https://cdn.simpleicons.org/zig' },
  { name: 'PHP', src: 'https://cdn.simpleicons.org/php' },
  { name: 'Elixir', src: 'https://cdn.simpleicons.org/elixir' },
  { name: 'Erlang', src: 'https://cdn.simpleicons.org/erlang' },
  { name: 'Bash', src: 'https://cdn.simpleicons.org/gnubash' },
  { name: 'Solidity', src: 'https://cdn.simpleicons.org/solidity' },
  { name: 'Haskell', src: 'https://cdn.simpleicons.org/haskell' },
  { name: 'Lua', src: 'https://cdn.simpleicons.org/lua' },
  { name: 'Scala', src: 'https://cdn.simpleicons.org/scala' },
  { name: 'Mojo', src: 'https://raw.githubusercontent.com/modularml/mojo/main/docs/images/Mojo_Logo.svg' },
  { name: 'YAML', src: 'https://cdn.simpleicons.org/yaml' },
  { name: 'JSON', src: 'https://cdn.simpleicons.org/json' },
  { name: 'HCL', src: 'https://cdn.simpleicons.org/hashicorp' },
  { name: 'TOML', src: 'https://cdn.simpleicons.org/toml' },
]

function App() {
  return (
    <>
      <header>
        <img
          src="/favicon.svg"
          className="home-logo"
          alt="Alchememe logo"
          width={140}
          height={140}
        />
        <h1>Alchememe</h1>
        <p className="mission-statement">
          The mission is to become the best vibe coding tool in the world!
        </p>
      </header>

      <div className="grid">
        <section className="component-card athanor">
          <span className="badge badge-athanor">Orchestrator</span>
          <h2>Athanor</h2>
          <p>A sovereign, high-performance development orchestrator and "Cockpit" for agentic code mutation.</p>
          <ul className="feature-list">
            <li><strong>Legislator of Intent:</strong> Formulates complex Dialectic Actions for the AI to execute.</li>
            <li><strong>Adaptive TUI:</strong> A professional IDE-like terminal interface built on <code>textual</code>.</li>
            <li><strong>Real-time Telemetry:</strong> Full visibility into costs, AI thought processes, and tool logs.</li>
            <li><strong>Native Python 3.14:</strong> Optimized for high-performance interpreter patterns.</li>
          </ul>
          <div className="card-links">
            <a className="link-button" href="https://athanor.alchememe.com" target="_blank">
              <span aria-hidden="true">🌐</span> Website
            </a>
            <a className="link-button" href="https://github.com/hoytnix/athanor" target="_blank">
              <span aria-hidden="true">🐙</span> GitHub
            </a>
          </div>
        </section>

        <section className="component-card patchiest">
          <span className="badge badge-patchiest">Engine</span>
          <h2>Patchiest</h2>
          <p>The core AST surgical mutator that powers the Alchememe ecosystem with deterministic precision.</p>
          <ul className="feature-list">
            <li><strong>Surgical Mutations:</strong> Precise AST-level insertions and deletions replace full-file regeneration.</li>
            <li><strong>Patchiest Protocol:</strong> A strict schema for AI-driven code transformation, eliminating hallucinations.</li>
            <li><strong>Transactional Reliability:</strong> Ensures code changes are safe and structurally sound before commitment.</li>
            <li><strong>46x Speed Advantage:</strong> Drastically reduces token output and increases iteration speed.</li>
          </ul>
          <div className="card-links">
            <a className="link-button" href="https://patchiest.alchememe.com" target="_blank">
              <span aria-hidden="true">🌐</span> Website
            </a>
            <a className="link-button" href="https://github.com/hoytnix/patchiest" target="_blank">
              <span aria-hidden="true">🐙</span> GitHub
            </a>
          </div>
        </section>
      </div>

      <div className="card">
        <h3>The Alchemical Advantage</h3>
        <p>
          Alchememe bridges the gap between the creative <strong>Mythos</strong> of modern AI and the structural <strong>Logos</strong> of software engineering.
          By combining Athanor's sovereign orchestration with Patchiest's surgical AST mutations, we enable a <strong>node-less, local-first</strong> development environment that is 98% more token-efficient than traditional tools.
        </p>
      </div>

      <section className="polyglot-section">
        <h3>Polyglot Support (Roadmap Logos)</h3>
        <p className="polyglot-warning">
          Roadmap preview only — current end-to-end implementation maturity is approximately <strong>5%</strong>. This logo wall reflects intended language and configuration coverage, not complete production readiness.
        </p>
        <p className="polyglot-note">
          Bash appears here for Patchiest editing workflows; Athanor execution remains WebAssembly-first and will not execute Bash.
        </p>
        <div className="logo-grid" aria-label="Polyglot language and config logos">
          {polyglotLogos.map((logo) => (
            <div className="logo-tile" key={logo.name}>
              <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" />
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </section>

      <footer>
        &copy; {new Date().getFullYear()} VIDA LIQUAMINE INC. All rights reserved. <br />
        <a href="https://tehwiz.com" target="_blank" rel="noopener noreferrer">A TehWiz Production.</a>
      </footer>
    </>
  )
}

export default App
