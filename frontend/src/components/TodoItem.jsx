import React from 'react';
import { useDispatch } from 'react-redux';
import { updateTodo, deleteTodo } from '../features/todos/todoSlice';
import { Trash2, CheckCircle, Circle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  const handleToggle = async () => {
    try {
      await dispatch(updateTodo({ 
        id: todo._id, 
        updates: { completed: !todo.completed } 
      })).unwrap();
      toast.success(todo.completed ? 'Task marked as pending' : 'Task completed!');
    } catch (err) {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteTodo(todo._id)).unwrap();
      toast.success('Task deleted');
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  return (
    <div className={`group flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.01] ${todo.completed ? 'bg-slate-50/50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800' : 'bg-white/40 dark:bg-white/5 border-white/20 shadow-sm'}`}>
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={handleToggle}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${todo.completed ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' : 'border-2 border-slate-300 dark:border-slate-700 hover:border-primary text-transparent hover:text-primary/30'}`}
          aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {todo.completed ? <CheckCircle size={20} /> : <Circle size={20} className="text-slate-400 group-hover:text-primary" />}
        </button>
        <div className="flex flex-col">
          <span className={`text-lg font-semibold transition-all duration-500 ${todo.completed ? 'line-through text-slate-400 dark:text-slate-600 italic' : 'text-slate-700 dark:text-slate-200'}`}>
            {todo.title}
          </span>
          <span className="text-[10px] uppercase tracking-tighter text-slate-400 font-bold">
            {new Date(todo.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
      
      <button 
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 p-2.5 text-slate-400 hover:text-error hover:bg-error/10 rounded-xl transition-all duration-300"
        title="Delete task"
        aria-label="Delete task"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default TodoItem;
