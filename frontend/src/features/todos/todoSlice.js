import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

// Async thunks
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async ({ page = 1, limit = 10 } = {}) => {
  const response = await api.get(`/todos?page=${page}&limit=${limit}`);
  return response.data;
});

export const addTodo = createAsyncThunk('todos/addTodo', async (title) => {
  const response = await api.post('/todos', { title });
  return response.data.data;
});

export const updateTodo = createAsyncThunk('todos/updateTodo', async ({ id, updates }) => {
  const response = await api.put(`/todos/${id}`, updates);
  return response.data.data;
});

export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id) => {
  await api.delete(`/todos/${id}`);
  return id;
});

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    todos: [],
    loading: false,
    error: null,
    filter: 'all', // 'all', 'completed', 'active'
    pagination: {
      total: 0,
      page: 1,
      pages: 1
    }
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    reorderTodos: (state, action) => {
      const { sourceIndex, destinationIndex } = action.payload;
      const [removed] = state.todos.splice(sourceIndex, 1);
      state.todos.splice(destinationIndex, 0, removed);
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Todos
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add Todo
      .addCase(addTodo.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.todos.unshift(action.payload);
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Update Todo
      .addCase(updateTodo.pending, (state, action) => {
        const { id, updates } = action.meta.arg;
        const index = state.todos.findIndex((todo) => todo._id === id);
        if (index !== -1) {
          // Store original state for rollback if needed (simple version)
          state.todos[index] = { ...state.todos[index], ...updates };
        }
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.todos.findIndex((todo) => todo._id === action.payload._id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        // In a more robust version, we would rollback here
      })
      // Delete Todo
      .addCase(deleteTodo.pending, (state, action) => {
        const id = action.meta.arg;
        state.todos = state.todos.filter((todo) => todo._id !== id);
      })
      .addCase(deleteTodo.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        // Rollback logic would go here
      });
  },
});

export const { setFilter, reorderTodos, setPage } = todoSlice.actions;
export default todoSlice.reducer;
