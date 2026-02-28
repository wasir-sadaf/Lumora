const contactItems = [
  { title: 'Email', value: 'hello@lumora.app' },
  { title: 'Partnerships', value: 'partners@lumora.app' },
  { title: 'Support Hours', value: 'Mon-Fri, 9:00 AM to 6:00 PM' }
];

const ContactPage = () => {
  return (
    <section className="dashboard-grid">
      <header className="dashboard-title">
        <p className="landing-kicker">Contact</p>
        <h2>Get in touch with the Lumora team.</h2>
        <p>Reach out for partnerships, support, or onboarding your organization.</p>
      </header>

      <article className="panel-card">
        <h3>Contact Channels</h3>
        <div className="public-info-list">
          {contactItems.map((item) => (
            <article key={item.title} className="public-info-item">
              <h4>{item.title}</h4>
              <p>{item.value}</p>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
};

export default ContactPage;
