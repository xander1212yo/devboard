import { timeAgo } from '../../utils/formatDate';
import Avatar from '../common/Avatar';
const ActivityFeed = ({ activities = [] }) => (
  <div className="space-y-4">
    {activities.length === 0 && <p className="text-gray-500 text-sm text-center py-8">No recent activity</p>}
    {activities.map((a, i) => (
      <div key={i} className="flex items-start gap-3">
        <Avatar name={a.user || 'U'} size="sm" />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-300"><span className="font-medium text-white">{a.user}</span> {a.action} <span className="text-indigo-400">{a.target}</span></p>
          <p className="text-xs text-gray-500 mt-0.5">{timeAgo(a.createdAt)}</p>
        </div>
      </div>
    ))}
  </div>
);
export default ActivityFeed;
