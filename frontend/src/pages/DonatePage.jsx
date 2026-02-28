import { useMemo, useState } from 'react';
import { CalendarClock, Hash, MapPin, Package, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

const foodCategories = ['Cooked Meals', 'Bakery', 'Produce', 'Dairy', 'Packaged'];

const initialRecentDonations = [
  { id: 'r-5', food: 'Chicken Rice Boxes', quantity: 24, status: 'Available', createdAt: '2026-02-28T10:45:00', thumbnail: 'CR' },
  { id: 'r-4', food: 'Vegetable Sandwich Packs', quantity: 16, status: 'Pending', createdAt: '2026-02-28T09:10:00', thumbnail: 'VS' },
  { id: 'r-3', food: 'Fruit Snack Cups', quantity: 30, status: 'Available', createdAt: '2026-02-27T19:20:00', thumbnail: 'FS' },
  { id: 'r-2', food: 'Mixed Veg Curry Trays', quantity: 12, status: 'Pending', createdAt: '2026-02-27T16:00:00', thumbnail: 'MV' }
];

const initialPastDonations = [
  { id: 'p-1', food: 'Lentil Meal Packs', quantity: 18, status: 'Picked Up', date: '2026-02-25' },
  { id: 'p-2', food: 'Bread Loaves', quantity: 10, status: 'Completed', date: '2026-02-23' },
  { id: 'p-3', food: 'Pasta Bowls', quantity: 22, status: 'Picked Up', date: '2026-02-20' },
  { id: 'p-4', food: 'Chicken Wraps', quantity: 14, status: 'Completed', date: '2026-02-18' }
];

const communityFeedMock = [
  { id: 'c-1', user: 'Ayesha K.', food: 'Rice and Beans', time: '2026-02-28 11:15 AM' },
  { id: 'c-2', user: 'Green Spoon Cafe', food: 'Salad Bowls', time: '2026-02-28 10:40 AM' },
  { id: 'c-3', user: 'Rahim M.', food: 'Fruit Packs', time: '2026-02-28 09:55 AM' },
  { id: 'c-4', user: 'Urban Bites', food: 'Sandwich Sets', time: '2026-02-27 08:30 PM' },
  { id: 'c-5', user: 'Lina T.', food: 'Vegetable Soup', time: '2026-02-27 06:45 PM' },
  { id: 'c-6', user: 'Community Kitchen 21', food: 'Dal and Rice', time: '2026-02-27 04:10 PM' }
];

const emptyForm = {
  food: '',
  quantity: '',
  category: 'Cooked Meals',
  pickupLocation: '',
  pickupDateTime: '',
  instructions: '',
  photos: []
};

const DonatePage = () => {
  const [form, setForm] = useState({
    ...emptyForm,
    food: 'Fresh Veg Meal Packs',
    quantity: '20',
    pickupLocation: 'House 14, Road 8, Dhanmondi',
    pickupDateTime: '2026-02-28T18:00',
    instructions: 'Please bring your own containers if possible.'
  });
  const [recentDonations, setRecentDonations] = useState(initialRecentDonations);
  const [pastDonations, setPastDonations] = useState(initialPastDonations);
  const [pastFilter, setPastFilter] = useState('All');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [editingRecentId, setEditingRecentId] = useState('');
  const [editingPastId, setEditingPastId] = useState('');
  const [editDraft, setEditDraft] = useState({ food: '', quantity: '', status: '' });

  const startEdit = (section, item) => {
    setError('');
    setEditDraft({
      food: item.food,
      quantity: String(item.quantity),
      status: item.status
    });

    if (section === 'recent') {
      setEditingRecentId(item.id);
      setEditingPastId('');
    } else {
      setEditingPastId(item.id);
      setEditingRecentId('');
    }
  };

  const saveEdit = (section, id) => {
    if (!editDraft.food || !editDraft.quantity) {
      setError('Food name and quantity are required.');
      return;
    }

    if (section === 'recent') {
      setRecentDonations((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, food: editDraft.food, quantity: Number(editDraft.quantity), status: editDraft.status }
            : item
        )
      );
      setEditingRecentId('');
    } else {
      setPastDonations((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, food: editDraft.food, quantity: Number(editDraft.quantity), status: editDraft.status }
            : item
        )
      );
      setEditingPastId('');
    }
  };

  const cancelEdit = () => {
    setEditingRecentId('');
    setEditingPastId('');
  };

  const deleteDonation = (section, id) => {
    if (section === 'recent') {
      setRecentDonations((prev) => prev.filter((item) => item.id !== id));
      if (editingRecentId === id) {
        setEditingRecentId('');
      }
    } else {
      setPastDonations((prev) => prev.filter((item) => item.id !== id));
      if (editingPastId === id) {
        setEditingPastId('');
      }
    }
  };

  const submitDonation = (event) => {
    event.preventDefault();
    setError('');

    if (!form.food || !form.quantity || !form.category || !form.pickupLocation || !form.pickupDateTime) {
      setError('Please complete all required fields.');
      return;
    }

    const newDonation = {
      id: `r-${Date.now()}`,
      food: form.food,
      quantity: Number(form.quantity),
      status: 'Pending',
      createdAt: new Date().toISOString(),
      thumbnail: form.food
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('')
    };

    setRecentDonations((prev) => [newDonation, ...prev].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    setShowSuccess(true);
    setForm(emptyForm);
    setTimeout(() => setShowSuccess(false), 2200);
  };

  const filteredPastDonations = useMemo(() => {
    if (pastFilter === 'All') return pastDonations;
    return pastDonations.filter((item) => item.status === pastFilter);
  }, [pastDonations, pastFilter]);

  return (
    <section className="dashboard-grid">
      <header className="dashboard-title">
        <h2>Donate Food</h2>
        <p>Share surplus food to help your community and reduce waste.</p>
      </header>

      {error ? <div className="error-box">{error}</div> : null}
      {showSuccess ? <div className="donate-success-toast">Donation added successfully!</div> : null}

      <div className="donate-top-grid">
        <article className="panel-card donate-form-card">
          <h3>Create Donation</h3>
          <p className="donate-section-note">Demo form is prefilled to showcase a sample submission flow.</p>

          <form className="donate-form-vertical" onSubmit={submitDonation}>
            <label className="donate-form-field">
              <span>Food Name / Description *</span>
              <input
                type="text"
                value={form.food}
                onChange={(e) => setForm((prev) => ({ ...prev, food: e.target.value }))}
                placeholder="Ex: Vegetable Biryani Packs"
                required
              />
            </label>

            <label className="donate-form-field with-icon">
              <span>Quantity / Portions *</span>
              <Hash size={15} className="field-icon" />
              <input
                type="number"
                min="1"
                value={form.quantity}
                onChange={(e) => setForm((prev) => ({ ...prev, quantity: e.target.value }))}
                placeholder="Ex: 20"
                required
              />
            </label>

            <label className="donate-form-field">
              <span>Category / Food Type *</span>
              <select value={form.category} onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))} required>
                {foodCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className="donate-form-field with-icon">
              <span>Pickup Location *</span>
              <MapPin size={15} className="field-icon" />
              <input
                type="text"
                value={form.pickupLocation}
                onChange={(e) => setForm((prev) => ({ ...prev, pickupLocation: e.target.value }))}
                placeholder="Ex: 21 Green Road, Dhaka"
                required
              />
            </label>

            <label className="donate-form-field with-icon">
              <span>Pickup Date & Time *</span>
              <CalendarClock size={15} className="field-icon" />
              <input
                type="datetime-local"
                value={form.pickupDateTime}
                onChange={(e) => setForm((prev) => ({ ...prev, pickupDateTime: e.target.value }))}
                required
              />
            </label>

            <label className="donate-form-field">
              <span>Special Instructions</span>
              <textarea
                rows={3}
                value={form.instructions}
                onChange={(e) => setForm((prev) => ({ ...prev, instructions: e.target.value }))}
                placeholder="Ex: Pickup near side entrance, call on arrival."
              />
            </label>

            <label className="donate-form-field">
              <span>Upload Photo(s) (Optional)</span>
              <input type="file" accept="image/*" multiple onChange={(e) => setForm((prev) => ({ ...prev, photos: Array.from(e.target.files || []) }))} />
            </label>

            <button className="primary-button donate-submit-button" type="submit">
              <Plus size={15} />
              <span>Donate Food</span>
            </button>
          </form>
        </article>

        <article className="panel-card donate-recent-card">
          <h3>Recently Donated (Not Picked Up Yet)</h3>
          <p className="donate-section-note">Newest first</p>
          <div className="donation-history-list">
            {recentDonations.map((item) => (
              <div className="donation-history-card" key={item.id}>
                {editingRecentId === item.id ? (
                  <div className="donation-edit-inline">
                    <input type="text" value={editDraft.food} onChange={(e) => setEditDraft((prev) => ({ ...prev, food: e.target.value }))} />
                    <input type="number" min="1" value={editDraft.quantity} onChange={(e) => setEditDraft((prev) => ({ ...prev, quantity: e.target.value }))} />
                    <select value={editDraft.status} onChange={(e) => setEditDraft((prev) => ({ ...prev, status: e.target.value }))}>
                      <option value="Pending">Pending</option>
                      <option value="Available">Available</option>
                    </select>
                    <div className="donation-actions">
                      <button className="primary-button donation-action-btn" type="button" onClick={() => saveEdit('recent', item.id)}>
                        <Save size={14} />
                        <span>Save</span>
                      </button>
                      <button className="ghost-button donation-action-btn" type="button" onClick={cancelEdit}>
                        <X size={14} />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="donation-history-left">
                      <span className="donation-thumb-placeholder" aria-hidden>
                        <Package size={16} />
                      </span>
                      <div>
                        <h4>{item.food}</h4>
                        <p>{item.quantity} portions</p>
                      </div>
                    </div>
                    <div className="donation-right">
                      <StatusBadge status={item.status} />
                      <div className="donation-actions">
                        <button className="ghost-button donation-action-btn" type="button" onClick={() => startEdit('recent', item)}>
                          <Pencil size={14} />
                          <span>Edit</span>
                        </button>
                        <button className="danger-button donation-action-btn" type="button" onClick={() => deleteDonation('recent', item.id)}>
                          <Trash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
            {!recentDonations.length ? <p className="empty-text">No recent donations.</p> : null}
          </div>
        </article>
      </div>

      <article className="panel-card">
        <div className="donate-section-head">
          <h3>Past Donations</h3>
          <select value={pastFilter} onChange={(e) => setPastFilter(e.target.value)} className="donate-filter">
            <option value="All">All Status</option>
            <option value="Picked Up">Picked Up</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="donation-history-list">
          {filteredPastDonations.map((item) => (
            <div className="donation-history-card" key={item.id}>
              {editingPastId === item.id ? (
                <div className="donation-edit-inline">
                  <input type="text" value={editDraft.food} onChange={(e) => setEditDraft((prev) => ({ ...prev, food: e.target.value }))} />
                  <input type="number" min="1" value={editDraft.quantity} onChange={(e) => setEditDraft((prev) => ({ ...prev, quantity: e.target.value }))} />
                  <select value={editDraft.status} onChange={(e) => setEditDraft((prev) => ({ ...prev, status: e.target.value }))}>
                    <option value="Picked Up">Picked Up</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <div className="donation-actions">
                    <button className="primary-button donation-action-btn" type="button" onClick={() => saveEdit('past', item.id)}>
                      <Save size={14} />
                      <span>Save</span>
                    </button>
                    <button className="ghost-button donation-action-btn" type="button" onClick={cancelEdit}>
                      <X size={14} />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="donation-history-left">
                    <span className="donation-thumb-placeholder" aria-hidden>
                      <Package size={16} />
                    </span>
                    <div>
                      <h4>{item.food}</h4>
                      <p>{item.quantity} portions | {item.date}</p>
                    </div>
                  </div>
                  <div className="donation-right">
                    <StatusBadge status={item.status} />
                    <div className="donation-actions">
                      <button className="ghost-button donation-action-btn" type="button" onClick={() => startEdit('past', item)}>
                        <Pencil size={14} />
                        <span>Edit</span>
                      </button>
                      <button className="danger-button donation-action-btn" type="button" onClick={() => deleteDonation('past', item.id)}>
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
          {!filteredPastDonations.length ? <p className="empty-text">No past donations in this filter.</p> : null}
        </div>
      </article>

      <article className="panel-card">
        <h3>Community Feed</h3>
        <p className="donate-section-note">Recent donations by other users</p>
        <div className="community-feed-list">
          {communityFeedMock.map((entry) => (
            <div className="community-feed-item" key={entry.id}>
              <div>
                <h4>{entry.user}</h4>
                <p>Donated: {entry.food}</p>
              </div>
              <span>{entry.time}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};

export default DonatePage;
