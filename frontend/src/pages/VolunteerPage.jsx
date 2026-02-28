import { useMemo, useState } from 'react';
import { CheckCircle2, HandHeart, PackageCheck, Trash2, Truck } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

const initialMyTasks = [
  {
    id: 'vt-1',
    type: 'Pickup',
    food: 'Rice and Vegetable Meal Packs',
    pickupLocation: 'Dhanmondi 12',
    dropoffLocation: 'Hope Shelter',
    timeWindow: '5:30 PM - 6:30 PM',
    status: 'Assigned'
  },
  {
    id: 'vt-2',
    type: 'Delivery',
    food: 'Bread and Fruit Boxes',
    pickupLocation: 'Banani 11',
    dropoffLocation: 'Care Point NGO',
    timeWindow: '6:00 PM - 7:00 PM',
    status: 'In Progress'
  },
  {
    id: 'vt-3',
    type: 'Support',
    food: 'Soup Meal Containers',
    pickupLocation: 'Gulshan 2',
    dropoffLocation: 'Community Center 4',
    timeWindow: '4:30 PM - 5:30 PM',
    status: 'Completed'
  }
];

const initialAvailableTasks = [
  {
    id: 'av-5',
    type: 'Delivery',
    food: 'Chicken Wrap Packs',
    pickupLocation: 'Mohakhali',
    dropoffLocation: 'Street Aid Hub',
    timeWindow: '7:00 PM - 8:00 PM',
    urgency: 'High',
    distance: '1.8 km',
    createdAt: '2026-02-28T11:05:00'
  },
  {
    id: 'av-4',
    type: 'Pickup',
    food: 'Vegetable Salad Bowls',
    pickupLocation: 'Uttara Sector 4',
    dropoffLocation: 'Wellbeing Shelter',
    timeWindow: '6:40 PM - 7:40 PM',
    urgency: 'Medium',
    distance: '2.6 km',
    createdAt: '2026-02-28T10:25:00'
  },
  {
    id: 'av-3',
    type: 'Support',
    food: 'Cooked Rice Boxes',
    pickupLocation: 'Mirpur 10',
    dropoffLocation: 'City Relief Camp',
    timeWindow: '5:30 PM - 6:30 PM',
    urgency: 'Low',
    distance: '3.4 km',
    createdAt: '2026-02-28T09:50:00'
  },
  {
    id: 'av-2',
    type: 'Delivery',
    food: 'Lentil Meal Packs',
    pickupLocation: 'Farmgate',
    dropoffLocation: 'Women Support Home',
    timeWindow: '8:00 PM - 9:00 PM',
    urgency: 'High',
    distance: '2.1 km',
    createdAt: '2026-02-28T08:35:00'
  }
];

const communityActivityMock = [
  { id: 'ca-1', name: 'Nabila R.', action: 'delivered 20 meals to Hope Shelter', time: '10 mins ago' },
  { id: 'ca-2', name: 'Arif H.', action: 'picked up soup packs from Banani', time: '25 mins ago' },
  { id: 'ca-3', name: 'Lumen Team', action: 'completed 3 support tasks', time: '40 mins ago' },
  { id: 'ca-4', name: 'Samiha T.', action: 'accepted a new delivery task', time: '1 hour ago' },
  { id: 'ca-5', name: 'Hasan M.', action: 'delivered bread packs to City Relief Camp', time: '2 hours ago' }
];

const urgencyScore = { High: 3, Medium: 2, Low: 1 };

const VolunteerPage = () => {
  const [myTasks, setMyTasks] = useState(initialMyTasks);
  const [availableTasks, setAvailableTasks] = useState(initialAvailableTasks);
  const [info, setInfo] = useState('');

  const sortedAvailableTasks = useMemo(
    () =>
      [...availableTasks].sort((a, b) => {
        const urgencyGap = urgencyScore[b.urgency] - urgencyScore[a.urgency];
        if (urgencyGap !== 0) return urgencyGap;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }),
    [availableTasks]
  );

  const stats = useMemo(() => {
    const completedTasks = myTasks.filter((task) => task.status === 'Completed').length;
    return {
      completedTasks,
      mealsDelivered: completedTasks * 14,
      co2SavedKg: (completedTasks * 9.2).toFixed(1)
    };
  }, [myTasks]);

  const updateTaskStatus = (taskId, nextStatus) => {
    setMyTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status: nextStatus } : task))
    );
    setInfo('Task status updated.');
    setTimeout(() => setInfo(''), 1800);
  };

  const acceptTask = (task) => {
    setAvailableTasks((prev) => prev.filter((item) => item.id !== task.id));
    setMyTasks((prev) => [
      {
        id: `vt-${Date.now()}`,
        type: task.type,
        food: task.food,
        pickupLocation: task.pickupLocation,
        dropoffLocation: task.dropoffLocation,
        timeWindow: task.timeWindow,
        status: 'Assigned'
      },
      ...prev
    ]);
    setInfo('Volunteer task accepted.');
    setTimeout(() => setInfo(''), 1800);
  };

  const removeMyTask = (taskId) => {
    setMyTasks((prev) => prev.filter((task) => task.id !== taskId));
    setInfo('Task removed from your list.');
    setTimeout(() => setInfo(''), 1800);
  };

  const removeAvailableTask = (taskId) => {
    setAvailableTasks((prev) => prev.filter((task) => task.id !== taskId));
    setInfo('Task removed from available tasks.');
    setTimeout(() => setInfo(''), 1800);
  };

  return (
    <section className="dashboard-grid">
      {/* Header */}
      <header className="dashboard-title">
        <h2>Volunteer</h2>
        <p>Help deliver food and support your local community.</p>
      </header>

      {info ? <div className="donate-success-toast">{info}</div> : null}

      {/* My volunteer tasks */}
      <article className="panel-card">
        <h3>My Volunteer Tasks</h3>
        <div className="volunteer-task-list">
          {myTasks.map((task) => (
            <div className="volunteer-task-card" key={task.id}>
              <div>
                <div className="volunteer-card-head">
                  <span className="volunteer-card-icon" aria-hidden>
                    <Truck size={16} />
                  </span>
                  <h4>{task.type} Task</h4>
                </div>
                <p>{task.food}</p>
                <p>Pickup: {task.pickupLocation}</p>
                <p>Drop-off: {task.dropoffLocation}</p>
                <p>Window: {task.timeWindow}</p>
              </div>
              <div className="volunteer-task-actions">
                <StatusBadge status={task.status} />
                <button
                  className="ghost-button"
                  type="button"
                  onClick={() => updateTaskStatus(task.id, 'In Progress')}
                  disabled={task.status !== 'Assigned'}
                >
                  <PackageCheck size={14} />
                  Mark as Picked Up
                </button>
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => updateTaskStatus(task.id, 'Completed')}
                  disabled={task.status !== 'In Progress'}
                >
                  <CheckCircle2 size={14} />
                  Mark as Delivered
                </button>
                <button className="danger-button" type="button" onClick={() => removeMyTask(task.id)}>
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* Available tasks */}
      <article className="panel-card">
        <h3>Available Volunteer Tasks</h3>
        <div className="volunteer-available-grid">
          {sortedAvailableTasks.map((task) => (
            <div className="volunteer-available-card" key={task.id}>
              <div className="volunteer-card-head">
                <span className="volunteer-card-icon" aria-hidden>
                  <Truck size={16} />
                </span>
                <h4>{task.type} Task</h4>
              </div>
              <p>{task.food}</p>
              <p>Pickup: {task.pickupLocation}</p>
              <p>Drop-off: {task.dropoffLocation}</p>
              <p>Window: {task.timeWindow}</p>
              <div className="volunteer-meta-row">
                <span className={`volunteer-urgency-badge ${task.urgency.toLowerCase()}`}>{task.urgency} Urgency</span>
                <span className="volunteer-distance">{task.distance}</span>
              </div>
              <div className="volunteer-available-actions">
                <button className="primary-button" type="button" onClick={() => acceptTask(task)}>
                  <HandHeart size={14} />
                  Accept Task
                </button>
                <button className="danger-button" type="button" onClick={() => removeAvailableTask(task.id)}>
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </article>

      {/* Stats */}
      <section className="volunteer-stats-grid">
        <article className="stat-card yellow">
          <p className="stat-label">Total Tasks Completed</p>
          <h3 className="stat-value">{stats.completedTasks}</h3>
        </article>
        <article className="stat-card green">
          <p className="stat-label">Meals Delivered</p>
          <h3 className="stat-value">{stats.mealsDelivered}</h3>
        </article>
        <article className="stat-card blue">
          <p className="stat-label">Estimated CO2 Saved</p>
          <h3 className="stat-value">
            {stats.co2SavedKg}
            <span>kg</span>
          </h3>
        </article>
      </section>

      {/* Community activity */}
      <article className="panel-card">
        <h3>Community Activity</h3>
        <p className="donate-section-note">Recent volunteer actions</p>
        <div className="community-feed-list">
          {communityActivityMock.map((entry) => (
            <div className="community-feed-item" key={entry.id}>
              <div>
                <h4>{entry.name}</h4>
                <p>{entry.action}</p>
              </div>
              <span>{entry.time}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};

export default VolunteerPage;
