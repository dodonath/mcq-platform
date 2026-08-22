export default function HomePage() {
  return (
    <section className="foundation-panel" aria-labelledby="page-title">
      <p className="eyebrow">Platform foundation</p>
      <h1 id="page-title">Interview practice, built to grow.</h1>
      <p>
        The application shell, routing, API cache, and accessibility baseline are ready.
        Quiz setup and question delivery arrive in the next milestone.
      </p>
      <dl className="foundation-status">
        <div>
          <dt>Frontend</dt>
          <dd>React, TypeScript, Vite</dd>
        </div>
        <div>
          <dt>Backend</dt>
          <dd>Spring Boot modular monolith</dd>
        </div>
        <div>
          <dt>Async boundary</dt>
          <dd>Kafka, planned for event workflows</dd>
        </div>
      </dl>
    </section>
  )
}
