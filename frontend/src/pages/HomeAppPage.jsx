import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { claimApi, donationApi, volunteerApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

const quickActions = [
  {
    icon: '🍱',
    title: 'Donate Food',
    description: 'List extra food in seconds and help local communities.',
    cta: 'Start donation',
    to: '/app/donate'
  },
  {
    icon: '📦',
    title: 'Receive Food',
    description: 'Browse available food and claim what is needed today.',
    cta: 'Browse food',
    to: '/app/receive'
  },
  {
    icon: '🚴',
    title: 'Volunteer',
    description: 'Accept delivery tasks and move food to where it matters.',
    cta: 'View tasks',
    to: '/app/volunteer'
  }
];

const formatTime = (value) => {
  if (!value) return 'Just now';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Just now';
  return date.toLocaleDateString();
};

const HomeAppPage = () => {
  const { token, user } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [available, setAvailable] = useState([]);
  const [myDonations, setMyDonations] = useState([]);
  const [myClaims, setMyClaims] = useState([]);
  const [myTasks, setMyTasks] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const [availableData, donationsData, claimsData, tasksData] = await Promise.all([
          donationApi.listAvailable(token),
          donationApi.listMine(token),
          claimApi.listMine(token),
          volunteerApi.listMine(token)
        ]);

        setAvailable(availableData);
        setMyDonations(donationsData);
        setMyClaims(claimsData);
        setMyTasks(tasksData);
      } catch (err) {
        setError(err.message);
        setAvailable([]);
        setMyDonations([]);
        setMyClaims([]);
        setMyTasks([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token]);

  const counts = useMemo(
    () => ({
      available: available.length,
      claims: myClaims.length,
      tasks: myTasks.length,
      completedClaims: myClaims.filter((item) => item.status === 'delivered').length,
      completedTasks: myTasks.filter((item) => item.status === 'delivered').length
    }),
    [available, myClaims, myTasks]
  );

  const impact = useMemo(() => {
    const donatedKg = myDonations.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const claimedKg = myClaims.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const deliveredKg = myTasks
      .filter((item) => item.status === 'delivered')
      .reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const totalFood = Number((donatedKg + claimedKg + deliveredKg).toFixed(1));
    const hasData = totalFood > 0;

    return {
      foodSavedKg: hasData ? totalFood : 42,
      co2PreventedKg: hasData ? Number((totalFood * 2.5).toFixed(1)) : 105,
      waterSavedLiters: hasData ? Math.round(totalFood * 1000) : 42000,
      peopleHelped: hasData ? Math.max(1, Math.round(totalFood / 6)) : 24
    };
  }, [myDonations, myClaims, myTasks]);

  const recentActivity = useMemo(() => {
    const donationEvents = myDonations.map((item) => ({
      key: `donation-${item.id}`,
      icon: '🍱',
      title: `Donated: ${item.title}`,
      subtitle: `${item.quantity} kg • ${item.location_name || 'Community pickup'}`,
      createdAt: item.created_at,
      to: '/app/donate'
    }));

    const claimEvents = myClaims.map((item) => ({
      key: `claim-${item.id}`,
      icon: '📦',
      title: `Claimed: ${item.title}`,
      subtitle: `${item.quantity} kg • status: ${item.status}`,
      createdAt: item.created_at,
      to: '/app/receive'
    }));

    const volunteerEvents = myTasks.map((item) => ({
      key: `task-${item.id}`,
      icon: '🚴',
      title: `Volunteer: ${item.title}`,
      subtitle: `${item.quantity} kg • status: ${item.status}`,
      createdAt: item.created_at,
      to: '/app/volunteer'
    }));

    return [...donationEvents, ...claimEvents, ...volunteerEvents]
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
      .slice(0, 8);
  }, [myDonations, myClaims, myTasks]);

  return (
    <section className="dashboard-grid home-dashboard">
      {/* Header / welcome section */}
      <header className="dashboard-title welcome-panel">
        <p className="landing-kicker">Welcome back{user?.name ? `, ${user.name}` : ''}</p>
        <h2>Welcome to Lumora</h2>
        <p>Turn extra food into impact.</p>
      </header>

      {/* Primary quick actions */}
      <section className="quick-actions-grid">
        {quickActions.map((action) => (
          <Link key={action.title} to={action.to} className="quick-action-card">
            <span className="quick-action-icon" aria-hidden>
              {action.icon}
            </span>
            <h3>{action.title}</h3>
            <p>{action.description}</p>
            <span className="quick-action-cta">{action.cta}</span>
          </Link>
        ))}
      </section>

      {/* Secondary status overview */}
      <section className="status-overview-grid">
        <article className="panel-card status-card">
          <div>
            <p className="status-label">🍱 Available Donations</p>
            <h3>{counts.available}</h3>
          </div>
          <span className="status-chip status-chip-green">Active</span>
          <Link to="/app/receive" className="status-link">
            View details
          </Link>
        </article>

        <article className="panel-card status-card">
          <div>
            <p className="status-label">📦 My Claims</p>
            <h3>{counts.claims}</h3>
            <p className="status-subtext">{counts.completedClaims} completed</p>
          </div>
          <span className="status-chip status-chip-blue">
            {counts.completedClaims > 0 ? 'Completed' : 'Active'}
          </span>
          <Link to="/app/receive" className="status-link">
            View details
          </Link>
        </article>

        <article className="panel-card status-card">
          <div>
            <p className="status-label">🚴 My Volunteer Tasks</p>
            <h3>{counts.tasks}</h3>
            <p className="status-subtext">{counts.completedTasks} delivered</p>
          </div>
          <span className="status-chip status-chip-yellow">
            {counts.completedTasks > 0 ? 'Completed' : 'Active'}
          </span>
          <Link to="/app/volunteer" className="status-link">
            View details
          </Link>
        </article>
      </section>

      {/* Compact impact snapshot */}
      <section className="panel-card">
        <h3>Impact Snapshot</h3>
        <div className="impact-snapshot-grid">
          <article className="impact-snapshot-card">
            <p>Food Saved</p>
            <h4>{impact.foodSavedKg} kg</h4>
          </article>
          <article className="impact-snapshot-card impact-snapshot-blue">
            <p>CO2 Prevented</p>
            <h4>{impact.co2PreventedKg} kg</h4>
          </article>
          <article className="impact-snapshot-card impact-snapshot-yellow">
            <p>Water Saved</p>
            <h4>{impact.waterSavedLiters} L</h4>
          </article>
          <article className="impact-snapshot-card">
            <p>People Helped</p>
            <h4>{impact.peopleHelped}</h4>
          </article>
        </div>
      </section>

      {/* Recent user activity */}
      <section className="panel-card">
        <h3>Recent Activity</h3>
        {loading ? <p className="empty-text">Loading activity...</p> : null}
        {!loading && !recentActivity.length ? (
          <p className="empty-text">No recent activity yet. Start by donating, claiming, or volunteering.</p>
        ) : null}
        {!loading && recentActivity.length ? (
          <div className="activity-list">
            {recentActivity.map((event) => (
              <Link to={event.to} key={event.key} className="activity-item">
                <div>
                  <p className="activity-title">
                    <span aria-hidden>{event.icon}</span> {event.title}
                  </p>
                  <p className="activity-subtitle">{event.subtitle}</p>
                </div>
                <span className="activity-time">{formatTime(event.createdAt)}</span>
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      {error ? <div className="error-box">{error}</div> : null}
    </section>
  );
};

export default HomeAppPage;
