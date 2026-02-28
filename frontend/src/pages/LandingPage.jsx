import { Link } from 'react-router-dom';
import PublicNav from '../components/PublicNav';

const facts = [
  { label: 'Food Wasted Globally', value: '1.3B tons / year' },
  { label: 'Global Emissions from Waste', value: '8-10% CO2' },
  { label: 'People Facing Food Insecurity', value: '735M+' }
];

const LandingPage = () => {
  return (
    <div className="landing-page landing-home-page">
      <PublicNav />

      <section className="home-section home-hero">
        <p className="landing-kicker">Reduce waste. Feed people. Measure impact.</p>
        <h1>Build a local food rescue network with one action-first account.</h1>
        <p>
          Lumora helps communities route surplus food to people who need it while tracking food saved,
          CO2 prevented, and water preserved.
        </p>
        <div className="home-cta-spotlight">
          <p>Start now</p>
          <div className="landing-cta-row">
          <Link to="/signup" className="primary-button landing-cta-btn landing-cta-primary">
            Create free account
          </Link>
          <Link to="/login" className="ghost-button landing-cta-btn landing-cta-secondary">
            I already have an account
          </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-why">
        <h2>Why Food Waste Matters</h2>
        <ul>
          <li>Edible food ends up in landfills while families still face hunger.</li>
          <li>Wasted food also wastes the water, energy, and labor used to produce it.</li>
          <li>Every rescued meal reduces methane emissions from organic landfill waste.</li>
        </ul>
      </section>

      <section className="home-section home-facts">
        <h2>Key Food Waste Facts</h2>
        <div className="home-facts-list">
          {facts.map((fact) => (
            <article key={fact.label} className="home-fact-item">
              <p>{fact.label}</p>
              <h3>{fact.value}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-how">
        <h2>How Lumora Works</h2>
        <div className="home-how-list">
          <article>
            <h3>Donors</h3>
            <p>List extra food quickly and monitor your environmental impact.</p>
          </article>
          <article>
            <h3>Receivers</h3>
            <p>Find nearby available food, claim it, and follow delivery updates.</p>
          </article>
          <article>
            <h3>Volunteers</h3>
            <p>Accept delivery tasks and close the loop for community food delivery.</p>
          </article>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;


