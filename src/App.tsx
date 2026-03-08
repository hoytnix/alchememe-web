import './App.css'

const polyglotTiers = [
  {
    name: "Tier 1: The Structural-Only Tier",
    description: "Data, Config, & Contracts",
    logos: [
      { name: 'YAML', src: 'https://cdn.simpleicons.org/yaml' },
      { name: 'JSON', src: 'https://cdn.simpleicons.org/json' },
      { name: 'TOML', src: 'https://cdn.simpleicons.org/toml' },
      { name: 'HCL', src: 'https://cdn.simpleicons.org/hashicorp' },
      { name: 'Solidity', src: 'https://cdn.simpleicons.org/solidity' },
    ]
  },
  {
    name: "Tier 2: The Native WASI Targets",
    description: "Compiled Languages",
    logos: [
      { name: 'Rust', src: 'https://cdn.simpleicons.org/rust' },
      { name: 'C', src: 'https://cdn.simpleicons.org/c' },
      { name: 'C++', src: 'https://cdn.simpleicons.org/cplusplus' },
      { name: 'Go', src: 'https://cdn.simpleicons.org/go' },
    ]
  },
  {
    name: "Tier 3: The Scripting Heavyweights",
    description: "Interpreted Languages",
    logos: [
      { name: 'Python', src: 'https://cdn.simpleicons.org/python' },
      { name: 'JavaScript', src: 'https://cdn.simpleicons.org/javascript' },
      { name: 'TypeScript', src: 'https://cdn.simpleicons.org/typescript' },
      { name: 'Lua', src: 'https://cdn.simpleicons.org/lua' },
    ]
  }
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
          The Antidote to the AI Coding Crisis. Turning probabilistic vibes into mathematically guaranteed software engineering.
        </p>
      </header>

      <div className="core-concept">
        <h2>The Core Concept</h2>
        <p><strong>Aspiration is not Execution.</strong> We never let the AI touch the live codebase directly. Sovereignty over convenience.</p>
      </div>

      <div className="grid">
        <section className="component-card athanor">
          <span className="badge badge-athanor">Orchestrator</span>
          <h2>Athanor</h2>
          <p>A sovereign, high-performance development orchestrator and "Cockpit" for agentic code mutation.</p>
          <ul className="feature-list">
            <li><strong>Legislator of Intent:</strong> Formulates complex Dialectic Actions for the AI to execute.</li>
            <li><strong>Adaptive TUI:</strong> A professional IDE-like terminal interface built on <code>textual</code>.</li>
            <li><strong>Real-time Telemetry:</strong> Full visibility into costs, AI thought processes, and tool logs.</li>
            <li><strong>Native Rust 2021:</strong> Optimized for high-performance safety and concurrency.</li>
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
        <section className="component-card awsm">
          <span className="badge badge-awsm">DSL / Language</span>
          <h2>awsm.wasm</h2>
          <p>A total, purely functional WebAssembly Mutation Language for AST modifications.</p>
          <ul className="feature-list">
            <li><strong>Mathematical Determinism:</strong> Yields identical PWS receipts via Stable Pointer Hashes.</li>
            <li><strong>AWSM-WASI ABI:</strong> Total and sub-Turing execution eliminates infinite loops and uncontrolled I/O.</li>
            <li><strong>Pure Verification:</strong> Severely deterministic rules that execute exclusively in functional bounds.</li>
            <li><strong>1:1 Semantic Parity:</strong> Full equivalence with legacy TypeScript pipelines.</li>
          </ul>
          <div className="card-links">
            <a className="link-button" href="https://awsm.alchememe.com/" target="_blank">
              <span aria-hidden="true">🌐</span> Website
            </a>
            <a className="link-button" href="https://github.com/hoytnix/awsm.wasm" target="_blank">
              <span aria-hidden="true">🐙</span> GitHub
            </a>
          </div>
        </section>
        <section className="component-card kiln">
          <span className="badge badge-kiln">Crucible / Verification</span>
          <h2>KILN</h2>
          <p>A mathematically secure sandbox built on WebAssembly (Wasmtime/WASI).</p>
          <ul className="feature-list">
            <li><strong>Shadow Directory:</strong> Intent is staged in <code>.kiln/aspiration/</code>.</li>
            <li><strong>Capability Limits:</strong> Fired inside the WASI sandbox with strict limits (no network, metered CPU).</li>
            <li><strong>Purity Checks:</strong> The Rust compiler runs structural checks. If it fails, it's discarded.</li>
            <li><strong>Safe Quench:</strong> Merges seamlessly only if it passes all tests.</li>
          </ul>
          <div className="card-links">
            <a className="link-button" href="https://kiln.alchememe.com" target="_blank">
              <span aria-hidden="true">🌐</span> Website
            </a>
            <a className="link-button" href="https://github.com/hoytnix/kiln" target="_blank">
              <span aria-hidden="true">🐙</span> GitHub
            </a>
          </div>
        </section>
      </div>

      <div className="grid transactional-loop">
        <section className="component-card loop-card">
          <span className="badge badge-loop">The Transactional Loop</span>
          <h2>Mold &rarr; Fire &rarr; Quench</h2>
          <p>The strict, local physics engine for coding.</p>
          <ul className="feature-list">
            <li><strong>MOLD:</strong> Aspiration is gathered. AI intent is formulated into Dialectic Actions.</li>
            <li><strong>FIRE:</strong> Actions are fired inside KILN. Patchiest translates them into deterministic AST mutations.</li>
            <li><strong>QUENCH:</strong> Once purity is mathematically guaranteed, changes are quenched into the live repository. Rejects rented-cloud container bloat.</li>
          </ul>
        </section>
      </div>

      <div className="card advantage">
        <h3>The Sovereign Triad & AWSM</h3>
        <p>
          Alchememe bridges the gap between the creative <strong>Mythos</strong> of modern AI and the structural <strong>Logos</strong> of software engineering.
          By combining Athanor's sovereign orchestration with Patchiest's surgical AST mutations driven by the purely functional <strong>awsm.wasm</strong> DSL, and KILN's mathematically secure sandbox, we have built a strict, local physics engine for coding.
        </p>
      </div>

      <section className="polyglot-section">
        <h3>Polyglot Support Matrix: The Barren-Host Shim</h3>
        <p className="polyglot-warning">
          We're starting by implementing Tier 1, then Tier 2, then finally Tier 3. 
          The ecosystem must treat every language through a specific architectural lens that prioritizes mathematical determinism over "vibe-based" execution.
        </p>

        {polyglotTiers.map((tier) => (
          <div className="tier-block" key={tier.name} style={{ marginTop: '2rem' }}>
            <h4>{tier.name} <small>({tier.description})</small></h4>
            <div className="logo-grid" aria-label={`Polyglot logos for ${tier.name}`}>
              {tier.logos.map((logo) => (
                <div className="logo-tile" key={logo.name}>
                  <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" />
                  <span>{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <footer>
        &copy; {new Date().getFullYear()} VIDA LIQUAMINE INC. All rights reserved. <br />
        <a href="https://tehwiz.com" target="_blank" rel="noopener noreferrer">A TehWiz Production.</a>
      </footer>
    </>
  )
}

export default App
