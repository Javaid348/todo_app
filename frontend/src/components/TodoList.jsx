import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, reorderTodos, setPage } from '../features/todos/todoSlice';
import TodoItem from './TodoItem';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TodoList = () => {
  const dispatch = useDispatch();
  const { todos, loading, error, filter, pagination } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(fetchTodos({ page: pagination.page }));
  }, [dispatch, pagination.page]);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const onDragEnd = (result) => {
    if (!result.destination) return;
    
    dispatch(reorderTodos({
      sourceIndex: result.source.index,
      destinationIndex: result.destination.index
    }));
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= pagination.pages) {
      dispatch(setPage(newPage));
    }
  };

  if (loading && todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <p className="mt-6 text-slate-500 text-lg font-bold tracking-tight">Syncing your tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error glass shadow-2xl my-6 rounded-2xl border-error/20">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <span className="font-bold">Error: {error}</span>
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-20 px-6 bg-slate-100/30 dark:bg-slate-800/20 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-slate-800 animate-fade-in">
        <div className="text-6xl mb-4 opacity-20">✨</div>
        <p className="text-slate-500 text-xl font-black mb-2">Clear Skies!</p>
        <p className="text-slate-400 font-medium">No tasks found in this view. Time to relax or start fresh.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="todos">
          {(provided) => (
            <div 
              {...provided.droppableProps} 
              ref={provided.innerRef} 
              className="space-y-4"
            >
              {filteredTodos.map((todo, index) => (
                <Draggable key={todo._id} draggableId={todo._id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`transition-all duration-300 ${snapshot.isDragging ? "shadow-[0_20px_50px_rgba(0,0,0,0.2)] scale-[1.03] z-50 ring-2 ring-primary/50" : ""}`}
                    >
                      <TodoItem todo={todo} />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Pagination Controls */}
      {pagination.pages > 1 && (
        <div className="flex justify-center items-center gap-6 pt-10">
          <button 
            className="w-12 h-12 rounded-2xl flex items-center justify-center glass hover:bg-white dark:hover:bg-slate-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed border border-white/20"
            disabled={pagination.page === 1 || loading}
            onClick={() => handlePageChange(pagination.page - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={22} className="text-slate-600 dark:text-slate-300" />
          </button>
          
          <div className="flex items-center gap-3 px-6 py-3 rounded-2xl glass border border-white/20 font-black">
            <span className="text-primary text-lg">{pagination.page}</span>
            <span className="text-slate-300 dark:text-slate-600 text-xl">/</span>
            <span className="text-slate-500 dark:text-slate-400 text-lg">{pagination.pages}</span>
          </div>

          <button 
            className="w-12 h-12 rounded-2xl flex items-center justify-center glass hover:bg-white dark:hover:bg-slate-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed border border-white/20"
            disabled={pagination.page === pagination.pages || loading}
            onClick={() => handlePageChange(pagination.page + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={22} className="text-slate-600 dark:text-slate-300" />
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoList;
