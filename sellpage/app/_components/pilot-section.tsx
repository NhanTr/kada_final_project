import { homeContent } from "../../content/home";

export function PilotSection() {
  const { pilot } = homeContent;

  return (
    <section id="dang-ky" className="home-section pilot-section" aria-labelledby="pilot-title">
      <div className="container pilot-grid">
        <div>
          <span className="section-kicker">{pilot.kicker}</span>
          <h2 id="pilot-title">{pilot.title}</h2>
          <p>{pilot.description}</p>
        </div>
        <aside className="pilot-preparation" aria-labelledby="preparation-title">
          <h3 id="preparation-title">{pilot.preparationTitle}</h3>
          <ul>
            {pilot.preparation.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>{pilot.pendingNote}</p>
        </aside>
      </div>
    </section>
  );
}
