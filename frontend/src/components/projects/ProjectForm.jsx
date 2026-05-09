import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectSchema } from '../../utils/validators';
import Input from '../common/Input';
import Button from '../common/Button';
const ProjectForm = ({ onSubmit, defaultValues, loading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(projectSchema), defaultValues });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Project Title" placeholder="e.g. E-Commerce Platform" error={errors.title?.message} {...register('title')} />
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">Description</label>
        <textarea rows={4} placeholder="Describe the project..." className={`w-full bg-gray-800 border ${errors.description ? 'border-red-500' : 'border-gray-700'} text-gray-100 placeholder-gray-500 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none`} {...register('description')} />
        {errors.description && <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>}
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" loading={loading}>{defaultValues ? 'Update Project' : 'Create Project'}</Button>
      </div>
    </form>
  );
};
export default ProjectForm;
