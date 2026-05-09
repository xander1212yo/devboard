import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema } from '../../utils/validators';
import Input from '../common/Input';
import Button from '../common/Button';
const TaskForm = ({ onSubmit, defaultValues, loading, members = [] }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(taskSchema), defaultValues: defaultValues || { status: 'todo', priority: 'medium' } });
  const sel = 'w-full bg-gray-800 border border-gray-700 text-gray-100 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200';
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Task Title" placeholder="e.g. Design login page" error={errors.title?.message} {...register('title')} />
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">Description</label>
        <textarea rows={3} placeholder="Optional description..." className={`${sel} resize-none`} {...register('description')} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Status</label>
          <select className={sel} {...register('status')}>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="in_review">In Review</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Priority</label>
          <select className={sel} {...register('priority')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Assignee</label>
          <select className={sel} {...register('assignee')}>
            <option value="">Unassigned</option>
            {members.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
          </select>
        </div>
        <Input label="Due Date" type="date" error={errors.dueDate?.message} {...register('dueDate')} />
      </div>
      <div className="flex justify-end pt-2">
        <Button type="submit" loading={loading}>{defaultValues?._id ? 'Update Task' : 'Create Task'}</Button>
      </div>
    </form>
  );
};
export default TaskForm;
