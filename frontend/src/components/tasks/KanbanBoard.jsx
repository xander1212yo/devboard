import { DragDropContext } from '@hello-pangea/dnd';
import KanbanColumn from './KanbanColumn';
import { TASK_STATUS } from '../../utils/constants';
const KanbanBoard = ({ tasks, onDragEnd, onAddTask }) => {
  const columns = Object.values(TASK_STATUS);
  const getColumnTasks = (status) => tasks.filter(t => t.status === status);
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map(status => (
          <KanbanColumn key={status} status={status} tasks={getColumnTasks(status)} onAddTask={() => onAddTask(status)} />
        ))}
      </div>
    </DragDropContext>
  );
};
export default KanbanBoard;
