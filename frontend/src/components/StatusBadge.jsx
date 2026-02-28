import { CheckCircle2, CircleDashed, Clock3, LoaderCircle } from 'lucide-react';

const normalizeStatus = (value = '') => value.toLowerCase().replace(/\s+/g, '_');

const statusConfig = {
  available: { label: 'Available', tone: 'available', icon: CheckCircle2 },
  pending: { label: 'Pending', tone: 'pending', icon: Clock3 },
  assigned: { label: 'Assigned', tone: 'assigned', icon: Clock3 },
  claimed: { label: 'Claimed', tone: 'claimed', icon: LoaderCircle },
  in_progress: { label: 'In Progress', tone: 'in-progress', icon: LoaderCircle },
  collected: { label: 'Collected', tone: 'collected', icon: CheckCircle2 },
  picked_up: { label: 'Picked Up', tone: 'picked-up', icon: CheckCircle2 },
  completed: { label: 'Completed', tone: 'completed', icon: CheckCircle2 }
};

const StatusBadge = ({ status }) => {
  const key = normalizeStatus(status);
  const config = statusConfig[key] || { label: status || 'Unknown', tone: 'unknown', icon: CircleDashed };
  const Icon = config.icon;

  return (
    <span className={`status-badge status-badge-${config.tone}`}>
      <Icon size={14} />
      <span>{config.label}</span>
    </span>
  );
};

export default StatusBadge;
