import { homeContent } from "../../content/home";

export function ProblemSection() {
  const { problem } = homeContent;

  return (
    <section className="home-section problem-section" aria-labelledby="problem-title">
      <div className="container split-section">
        <div>
          <span className="section-kicker">{problem.kicker}</span>
          <h2 id="problem-title">{problem.title}</h2>
        </div>
        <div className="section-copy">
          {problem.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  const { workflow } = homeContent;

  return (
    <section id="cach-hoat-dong" className="home-section workflow-section" aria-labelledby="workflow-title">
      <div className="container">
        <div className="home-section-heading">
          <span className="section-kicker">{workflow.kicker}</span>
          <h2 id="workflow-title">{workflow.title}</h2>
        </div>
        <ol className="workflow-grid">
          {workflow.steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
