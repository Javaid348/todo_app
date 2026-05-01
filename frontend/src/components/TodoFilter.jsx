import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../features/todos/todoSlice';

const TodoFilter = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state) => state.todos.filter);

  const filters = [
    { name: 'All', value: 'all' },
    { name: 'Active', value: 'active' },
    { name: 'Done', value: 'completed' },
  ];

  return (
    <div className="flex justify-center">
      <div className="p-1.5 glass rounded-2xl flex gap-1 border border-white/20">
        {filters.map((f) => (
          <button
            key={f.value}
            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all duration-300 ${currentFilter === f.value ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105' : 'text-slate-500 hover:bg-white/50 dark:hover:bg-slate-700/50 hover:text-slate-700 dark:hover:text-slate-200'}`}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TodoFilter;
