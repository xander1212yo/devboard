import { STATUS_LABELS, PRIORITY_LABELS } from '../../utils/constants';

export const StatusBadge = ({ status }) => (
  <span className={`badge badge-${status}`}>{STATUS_LABELS[status] || status}</span>
);
export const PriorityBadge = ({ priority }) => (
  <span className={`badge badge-${priority}`}>{PRIORITY_LABELS[priority] || priority}</span>
);
