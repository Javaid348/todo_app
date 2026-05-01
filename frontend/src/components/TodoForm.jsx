import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo } from '../features/todos/todoSlice';
import { PlusCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const TodoForm = () => {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.todos);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title.trim()) {
      try {
        await dispatch(addTodo(title.trim())).unwrap();
        toast.success('Task added successfully');
        setTitle('');
      } catch (err) {
        toast.error(err || 'Failed to add task');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="What needs to be done?"
            className="premium-input pr-12 h-14 text-lg font-medium"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
            aria-label="New task title"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
            <PlusCircle size={20} />
          </div>
        </div>
        <button 
          type="submit" 
          className="premium-btn-primary h-14 px-8 min-w-[120px]"
          disabled={loading || !title.trim()}
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            <span className="flex items-center gap-2">
              Add Task
            </span>
          )}
        </button>
      </div>
      {!title.trim() && !loading && (
        <p className="mt-2 text-xs text-slate-400 font-medium px-2 animate-pulse">
          Type something to start your flow...
        </p>
      )}
    </form>
  );
};

export default TodoForm;
