import { useMemo, useState } from 'react';
import { Check, CheckCircle2, HandHeart, Package, Trash2 } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

const initialClaims = [
  {
    id: 'mc-1',
    food: 'Vegetable Rice Meal Boxes',
    quantity: 10,
    donor: 'Green Spoon Cafe',
    location: 'Dhanmondi 27, Dhaka',
    pickupAt: '2026-02-28 06:30 PM',
    status: 'Pending'
  },
  {
    id: 'mc-2',
    food: 'Fruit and Bread Packs',
    quantity: 14,
    donor: 'Anonymous Donor',
    location: 'Banani Road 11',
    pickupAt: '2026-02-28 04:45 PM',
    status: 'Collected'
  },
  {
    id: 'mc-3',
    food: 'Chicken Pasta Trays',
    quantity: 8,
    donor: 'Urban Bites',
    location: 'Gulshan 2',
    pickupAt: '2026-02-27 08:10 PM',
    status: 'Completed'
  }
];

const initialAvailableDonations = [
  {
    id: 'ad-7',
    food: 'Spinach and Lentil Packs',
    quantity: 11,
    donor: 'Nourish Point',
    location: 'Rampura',
    pickupAt: '2026-02-28 09:05 PM',
    status: 'Available',
    thumbnail: 'SL'
  },
  {
    id: 'ad-6',
    food: 'Egg Fried Rice Boxes',
    quantity: 13,
    donor: 'City Meal Hub',
    location: 'Farmgate',
    pickupAt: '2026-02-28 08:40 PM',
    status: 'Pending',
    thumbnail: 'ER'
  },
  {
    id: 'ad-5',
    food: 'Mixed Veg Curry',
    quantity: 12,
    donor: 'Community Kitchen',
    location: 'Mirpur 10',
    pickupAt: '2026-02-28 08:15 PM',
    status: 'Available',
    thumbnail: 'MV'
  },
  {
    id: 'ad-4',
    food: 'Fresh Salad Bowls',
    quantity: 20,
    donor: 'Ayesha K.',
    location: 'Uttara Sector 7',
    pickupAt: '2026-02-28 07:10 PM',
    status: 'Pending',
    thumbnail: 'SB'
  },
  {
    id: 'ad-3',
    food: 'Lentil Soup Packs',
    quantity: 15,
    donor: 'Healthy Hub',
    location: 'Mohakhali',
    pickupAt: '2026-02-28 06:20 PM',
    status: 'Available',
    thumbnail: 'LS'
  },
  {
    id: 'ad-2',
    food: 'Rice and Egg Meals',
    quantity: 18,
    donor: 'Rahim M.',
    location: 'Badda Link Road',
    pickupAt: '2026-02-28 05:35 PM',
    status: 'Available',
    thumbnail: 'RE'
  }
];

const communityFeedMock = [
  { id: 'rf-1', user: 'Lina T.', food: 'Bread and Bananas', time: '2026-02-28 11:30 AM' },
  { id: 'rf-2', user: 'Fresh Table', food: 'Cooked Rice', time: '2026-02-28 10:55 AM' },
  { id: 'rf-3', user: 'Sabbir A.', food: 'Chicken Wraps', time: '2026-02-28 09:45 AM' },
  { id: 'rf-4', user: 'Noor Foundation', food: 'Soup Bowls', time: '2026-02-27 08:00 PM' },
  { id: 'rf-5', user: 'Urban Community', food: 'Fruit Packs', time: '2026-02-27 07:15 PM' },
  { id: 'rf-6', user: 'Green Basket', food: 'Vegetable Mix', time: '2026-02-27 05:20 PM' }
];

const ReceivePage = () => {
  const [myClaims, setMyClaims] = useState(initialClaims);
  const [availableDonations, setAvailableDonations] = useState(initialAvailableDonations);
  const [infoMessage, setInfoMessage] = useState('');

  const sortedAvailable = useMemo(
    () =>
      [...availableDonations].sort(
        (a, b) => new Date(b.pickupAt.replace(' ', 'T')) - new Date(a.pickupAt.replace(' ', 'T'))
      ),
    [availableDonations]
  );

  const handleMarkCollected = (id) => {
    setMyClaims((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === 'Pending') return { ...item, status: 'Collected' };
        if (item.status === 'Collected') return { ...item, status: 'Completed' };
        return item;
      })
    );
    setInfoMessage('Claim status updated.');
    setTimeout(() => setInfoMessage(''), 1800);
  };

  const handleClaimDonation = (id) => {
    const picked = availableDonations.find((item) => item.id === id);
    if (!picked) return;

    setAvailableDonations((prev) => prev.filter((item) => item.id !== id));
    setMyClaims((prev) => [
      {
        id: `mc-${Date.now()}`,
        food: picked.food,
        quantity: picked.quantity,
        donor: picked.donor,
        location: picked.location,
        pickupAt: picked.pickupAt,
        status: 'Pending'
      },
      ...prev
    ]);
    setInfoMessage('Donation claimed successfully.');
    setTimeout(() => setInfoMessage(''), 1800);
  };

  const handleRemoveClaim = (id) => {
    setMyClaims((prev) => prev.filter((item) => item.id !== id));
    setInfoMessage('Claim removed from your list.');
    setTimeout(() => setInfoMessage(''), 1800);
  };

  const handleRemoveAvailable = (id) => {
    setAvailableDonations((prev) => prev.filter((item) => item.id !== id));
    setInfoMessage('Donation removed from available list.');
    setTimeout(() => setInfoMessage(''), 1800);
  };

  return (
    <section className="dashboard-grid">
      {/* Header */}
      <header className="dashboard-title">
        <h2>Receive Food</h2>
        <p>Claim available donations near you and reduce food waste.</p>
      </header>

      {infoMessage ? <div className="donate-success-toast">{infoMessage}</div> : null}

      {/* My claims section */}
      <article className="panel-card">
        <h3>My Claims</h3>
        <div className="receive-claims-list">
          {myClaims.map((item) => (
            <div className="receive-claim-card" key={item.id}>
              <div className="receive-claim-main">
                <h4>{item.food}</h4>
                <p>{item.quantity} portions</p>
                <p>Donor: {item.donor}</p>
                <p>Pickup: {item.location}</p>
                <p>{item.pickupAt}</p>
              </div>
              <div className="receive-claim-actions">
                <StatusBadge status={item.status} />
                <div className="receive-claim-buttons">
                  <button
                    className="ghost-button"
                    type="button"
                    onClick={() => handleMarkCollected(item.id)}
                    disabled={item.status === 'Completed'}
                  >
                    {item.status === 'Pending' ? <Check size={14} /> : <CheckCircle2 size={14} />}
                    {item.status === 'Pending' ? 'Mark as Collected' : item.status === 'Collected' ? 'Mark Completed' : 'Completed'}
                  </button>
                  <button className="danger-button" type="button" onClick={() => handleRemoveClaim(item.id)}>
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* Available donations section */}
      <article className="panel-card">
        <h3>Available Donations</h3>
        <div className="receive-available-grid">
          {sortedAvailable.map((item) => (
            <div className="receive-available-card" key={item.id}>
              <div className="receive-card-head">
                <span className="donation-thumb-placeholder" aria-hidden>
                  <Package size={16} />
                </span>
                <div>
                  <h4>{item.food}</h4>
                  <p>{item.quantity} portions</p>
                </div>
              </div>
              <p>Donor: {item.donor}</p>
              <p>Pickup: {item.location}</p>
              <p>{item.pickupAt}</p>
              <div className="receive-available-actions">
                <StatusBadge status={item.status} />
                <div className="receive-available-buttons">
                  <button className="primary-button" type="button" onClick={() => handleClaimDonation(item.id)}>
                    <HandHeart size={14} />
                    Claim
                  </button>
                  <button className="danger-button" type="button" onClick={() => handleRemoveAvailable(item.id)}>
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* Community feed */}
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

export default ReceivePage;
