import { useState } from 'react';
import { Send, Trash2 } from 'lucide-react';
import Avatar from '../common/Avatar';
import { timeAgo } from '../../utils/formatDate';
import { useAuth } from '../../context/AuthContext';
const CommentSection = ({ comments = [], onAdd, onDelete, loading }) => {
  const [text, setText] = useState('');
  const { user } = useAuth();
  const handleSubmit = (e) => { e.preventDefault(); if (!text.trim()) return; onAdd(text); setText(''); };
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-300 mb-4">Comments ({comments.length})</h3>
      <div className="space-y-4 mb-6">
        {comments.map((c, i) => (
          <div key={c._id || i} className="flex gap-3">
            <Avatar name={c.author?.name || 'U'} size="sm" />
            <div className="flex-1 bg-gray-800 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-white">{c.author?.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">{timeAgo(c.createdAt)}</span>
                  {(user?._id === c.author?._id || user?.role === 'admin') && <button onClick={() => onDelete(c._id)} className="text-gray-600 hover:text-red-400 transition-colors"><Trash2 size={12} /></button>}
                </div>
              </div>
              <p className="text-sm text-gray-300">{c.body}</p>
            </div>
          </div>
        ))}
        {comments.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No comments yet</p>}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <Avatar name={user?.name || 'U'} size="sm" />
        <div className="flex-1 flex gap-2">
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Add a comment..." className="flex-1 bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200" />
          <button type="submit" disabled={loading || !text.trim()} className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-3 py-2 rounded-lg transition-colors"><Send size={16} /></button>
        </div>
      </form>
    </div>
  );
};
export default CommentSection;
