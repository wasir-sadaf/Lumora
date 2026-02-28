const faqs = [
  {
    q: 'Who can use Lumora?',
    a: 'Community kitchens, restaurants, households, NGOs, and local volunteers can all join Lumora.'
  },
  {
    q: 'How is food safety handled?',
    a: 'Donors provide expiry and condition details. Receivers and volunteers can verify at pickup and delivery.'
  },
  {
    q: 'How is impact calculated?',
    a: 'Lumora estimates CO2 and water savings from total rescued food quantity for quick impact reporting.'
  },
  {
    q: 'Can one account perform all actions?',
    a: 'Yes. Any authenticated account can donate food, claim food, and volunteer for delivery tasks in one workflow.'
  }
];

const FAQPage = () => {
  return (
    <section className="dashboard-grid">
      <header className="dashboard-title">
        <p className="landing-kicker">FAQ</p>
        <h2>Frequently Asked Questions</h2>
        <p>Everything you need to know to start using Lumora effectively.</p>
      </header>

      <article className="panel-card">
        <h3>Common Questions</h3>
        <div className="public-info-list">
          {faqs.map((item) => (
            <article key={item.q} className="public-info-item">
              <h4>{item.q}</h4>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
};

export default FAQPage;
