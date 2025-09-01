import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch initial tasks from JSONPlaceholder
export const fetchInitialTasks = createAsyncThunk(
  "tasks/fetchInitialTasks",
  async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=10"
    );
    const data = await response.json();
    return data.map((task) => ({
      id: task.id,
      title: task.title,
      description: `Task from API - ${task.title}`,
      priority: "medium",
      completed: task.completed,
      createdAt: new Date().toISOString(),
      isFromAPI: true,
    }));
  }
);

const loadTasksFromStorage = () => {
  try {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch {
    return [];
  }
};

const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (error) {
    console.error("Failed to save tasks to localStorage:", error);
  }
};

const initialState = {
  tasks: loadTasksFromStorage(),
  filter: "all", // 'all', 'completed', 'pending'
  loading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        priority: action.payload.priority,
        completed: false,
        createdAt: new Date().toISOString(),
        isFromAPI: false,
      };
      state.tasks.push(newTask);
      saveTasksToStorage(state.tasks);
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        saveTasksToStorage(state.tasks);
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      saveTasksToStorage(state.tasks);
    },
    updateTask: (state, action) => {
      const { id, title, description, priority } = action.payload;
      const task = state.tasks.find((task) => task.id === id);
      if (task) {
        task.title = title;
        task.description = description;
        task.priority = priority;
        saveTasksToStorage(state.tasks);
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    clearTasks: (state) => {
      state.tasks = [];
      saveTasksToStorage(state.tasks);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInitialTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInitialTasks.fulfilled, (state, action) => {
        state.loading = false;
        // Only add API tasks if we don't have any tasks yet
        if (state.tasks.length === 0) {
          state.tasks = action.payload;
          saveTasksToStorage(state.tasks);
        }
      })
      .addCase(fetchInitialTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  addTask,
  toggleTask,
  deleteTask,
  updateTask,
  setFilter,
  clearTasks,
} = tasksSlice.actions;
export default tasksSlice.reducer;
