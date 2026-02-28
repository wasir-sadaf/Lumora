import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi, claimApi, donationApi, volunteerApi } from '../api/client';
import { useAuth } from '../context/AuthContext';

const getInitials = (name) =>
  (name || 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

const getBadgeType = (status) => {
  if (['delivered', 'completed'].includes(status)) return 'completed';
  if (['accepted', 'picked_up', 'in_delivery', 'available', 'claimed'].includes(status)) return 'active';
  return 'pending';
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const { token, user, logout, refreshProfile } = useAuth();

  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });
  const [form, setForm] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [donations, setDonations] = useState([]);
  const [claims, setClaims] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [impact, setImpact] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const [profileData, donationsData, claimsData, tasksData, impactData] = await Promise.all([
          authApi.me(token),
          donationApi.listMine(token),
          claimApi.listMine(token),
          volunteerApi.listMine(token),
          authApi.getImpactSummary(token)
        ]);

        const nextProfile = {
          name: profileData.user?.name || '',
          email: profileData.user?.email || '',
          phone: profileData.user?.phone || ''
        };

        setProfile(nextProfile);
        setForm(nextProfile);
        setDonations(donationsData);
        setClaims(claimsData);
        setTasks(tasksData);
        setImpact(impactData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token]);

  const donationDone = useMemo(
    () => donations.filter((item) => item.status === 'delivered').length,
    [donations]
  );
  const claimDone = useMemo(
    () => claims.filter((item) => item.status === 'delivered').length,
    [claims]
  );
  const deliveryDone = useMemo(
    () => tasks.filter((item) => item.status === 'delivered').length,
    [tasks]
  );

  const handleEditSave = async (event) => {
    event.preventDefault();
    setInfoMessage('');

    // Backend profile update endpoint is not available yet; keep edit flow demo-friendly.
    setProfile((prev) => ({ ...prev, name: form.name, phone: form.phone }));
    await refreshProfile().catch(() => {});
    setEditing(false);
    setInfoMessage('Profile updated locally. Add PUT /api/auth/me to persist phone/name server-side.');
  };

  const handleSignOut = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const totals = impact?.totals || { foodSavedKg: 0, co2SavedKg: 0, waterSavedLiters: 0 };

  return (
    <section className="dashboard-grid">
      {/* Header */}
      <header className="dashboard-title">
        <h2>My Profile</h2>
        <p>Manage your account and review your donation, claim, and volunteer history.</p>
      </header>

      {error ? <div className="error-box">{error}</div> : null}
      {infoMessage ? <div className="profile-info-box">{infoMessage}</div> : null}

      {/* User info card */}
      <article className="panel-card profile-user-card">
        <div className="profile-user-head">
          <div className="profile-avatar">{getInitials(profile.name)}</div>
          <div>
            <h3>{profile.name || 'Lumora User'}</h3>
            <p>{profile.email || 'No email available'}</p>
            <p>{profile.phone || 'Phone not provided'}</p>
          </div>
        </div>

        {!editing ? (
          <div className="profile-action-row">
            <button className="ghost-button" type="button" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
            <button className="ghost-button" type="button">
              Change Password
            </button>
            <button className="danger-button" type="button" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        ) : (
          <form className="inline-form profile-edit-form" onSubmit={handleEditSave}>
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              required
            />
            <input value={form.email} disabled />
            <input
              placeholder="Phone number"
              value={form.phone}
              onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            />
            <div className="profile-action-row">
              <button className="primary-button" type="submit">
                Save
              </button>
              <button
                className="ghost-button"
                type="button"
                onClick={() => {
                  setForm(profile);
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </article>

      {/* Optional personal impact snapshot */}
      <section className="profile-impact-grid">
        <article className="stat-card green">
          <p className="stat-label">Food Saved</p>
          <h3 className="stat-value">
            {totals.foodSavedKg} <span>kg</span>
          </h3>
        </article>
        <article className="stat-card blue">
          <p className="stat-label">CO2 Prevented</p>
          <h3 className="stat-value">
            {totals.co2SavedKg} <span>kg</span>
          </h3>
        </article>
        <article className="stat-card yellow">
          <p className="stat-label">Water Saved</p>
          <h3 className="stat-value">
            {totals.waterSavedLiters} <span>L</span>
          </h3>
        </article>
        <article className="stat-card green">
          <p className="stat-label">Deliveries Done</p>
          <h3 className="stat-value">{deliveryDone}</h3>
        </article>
      </section>

      {/* Activity / history lists */}
      <section className="profile-history-grid">
        <article className="panel-card profile-list-card">
          <h3>Donations Made</h3>
          <p className="profile-list-meta">{donations.length} total • {donationDone} completed</p>
          <div className="profile-list-scroll">
            {loading ? <p className="empty-text">Loading donations...</p> : null}
            {!loading && !donations.length ? <p className="empty-text">No donations yet.</p> : null}
            {!loading &&
              donations.map((item) => (
                <div className="profile-list-item" key={`don-${item.id}`}>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.quantity} kg • {item.location_name}</p>
                  </div>
                  <span className={`status-pill ${getBadgeType(item.status)}`}>{item.status}</span>
                </div>
              ))}
          </div>
        </article>

        <article className="panel-card profile-list-card">
          <h3>Food Claimed</h3>
          <p className="profile-list-meta">{claims.length} total • {claimDone} completed</p>
          <div className="profile-list-scroll">
            {loading ? <p className="empty-text">Loading claims...</p> : null}
            {!loading && !claims.length ? <p className="empty-text">No claims yet.</p> : null}
            {!loading &&
              claims.map((item) => (
                <div className="profile-list-item" key={`claim-${item.id}`}>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.quantity} kg • source: {item.location_name || 'Community donor'}</p>
                  </div>
                  <span className={`status-pill ${getBadgeType(item.status)}`}>{item.status}</span>
                </div>
              ))}
          </div>
        </article>

        <article className="panel-card profile-list-card">
          <h3>Volunteer Tasks</h3>
          <p className="profile-list-meta">{tasks.length} total • {deliveryDone} delivered</p>
          <div className="profile-list-scroll">
            {loading ? <p className="empty-text">Loading volunteer tasks...</p> : null}
            {!loading && !tasks.length ? <p className="empty-text">No volunteer tasks yet.</p> : null}
            {!loading &&
              tasks.map((item) => (
                <div className="profile-list-item" key={`task-${item.id}`}>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.quantity} kg • {item.location_name}</p>
                  </div>
                  <span className={`status-pill ${getBadgeType(item.status)}`}>{item.status}</span>
                </div>
              ))}
          </div>
        </article>
      </section>
    </section>
  );
};

export default ProfilePage;
