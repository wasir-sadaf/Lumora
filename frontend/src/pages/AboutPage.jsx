const AboutPage = () => {
  return (
    <section className="dashboard-grid">
      <header className="dashboard-title">
        <p className="landing-kicker">About Lumora</p>
        <h2>Food-sharing infrastructure for neighborhoods and nonprofits.</h2>
        <p>
          Lumora connects local food donors, receivers, and volunteers in one action-first workflow so
          surplus food is redirected quickly and transparently.
        </p>
      </header>

      <article className="panel-card">
        <h3>What Lumora Solves</h3>
        <ul className="public-bullet-list">
          <li>Reduces edible food loss through fast listing and claim workflows.</li>
          <li>Improves last-mile coordination with volunteer delivery tasks.</li>
          <li>Provides measurable impact metrics for sustainability reporting.</li>
        </ul>
      </article>
    </section>
  );
};

export default AboutPage;
