import { createSlice, nanoid } from '@reduxjs/toolkit'

const STORAGE_KEY = 'taskflow.todos'
const THEME_KEY = 'taskflow.theme'

const starterTodos = [
  {
    id: nanoid(),
    title: 'Review weekly priorities',
    dueDate: new Date().toISOString().slice(0, 10),
    priority: 'High',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: nanoid(),
    title: 'Send project update',
    dueDate: '',
    priority: 'Medium',
    completed: true,
    createdAt: new Date().toISOString(),
  },
]

const loadTodos = () => {
  try {
    const savedTodos = localStorage.getItem(STORAGE_KEY)
    return savedTodos ? JSON.parse(savedTodos) : starterTodos
  } catch {
    return starterTodos
  }
}

const loadTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) || 'light'
  } catch {
    return 'light'
  }
}

const initialState = {
  todos: loadTodos(),
  filter: 'all',
  searchTerm: '',
  theme: loadTheme(),
  toast: null,
}

const showToast = (state, message, variant = 'success') => {
  state.toast = {
    id: Date.now(),
    message,
    variant,
  }
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.todos.unshift(action.payload)
        showToast(state, 'Todo added successfully')
      },
      prepare: ({ title, dueDate, priority }) => ({
        payload: {
          id: nanoid(),
          title: title.trim(),
          dueDate,
          priority,
          completed: false,
          createdAt: new Date().toISOString(),
        },
      }),
    },
    updateTodo: (state, action) => {
      const todo = state.todos.find((item) => item.id === action.payload.id)
      if (todo) {
        todo.title = action.payload.title.trim()
        todo.dueDate = action.payload.dueDate
        todo.priority = action.payload.priority
        showToast(state, 'Todo updated')
      }
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
      showToast(state, 'Todo deleted', 'danger')
    },
    toggleCompleted: (state, action) => {
      const todo = state.todos.find((item) => item.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
        showToast(state, todo.completed ? 'Marked as completed' : 'Moved to pending')
      }
    },
    reorderTodos: (state, action) => {
      const { sourceIndex, destinationIndex } = action.payload
      const visibleTodos = applyFilters(state.todos, state.filter, state.searchTerm)
      const movedTodo = visibleTodos[sourceIndex]

      if (!movedTodo || destinationIndex < 0 || destinationIndex >= visibleTodos.length) {
        return
      }

      const remainingTodos = state.todos.filter((todo) => todo.id !== movedTodo.id)
      const destinationTodo = visibleTodos[destinationIndex]
      const insertIndex = remainingTodos.findIndex((todo) => todo.id === destinationTodo.id)

      remainingTodos.splice(insertIndex, 0, movedTodo)
      state.todos = remainingTodos
      showToast(state, 'Todo order updated')
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark'
      showToast(state, `${state.theme === 'dark' ? 'Dark' : 'Light'} mode enabled`, 'info')
    },
    clearToast: (state) => {
      state.toast = null
    },
  },
})

export const applyFilters = (todos, filter, searchTerm) => {
  const normalizedSearch = searchTerm.trim().toLowerCase()

  return todos.filter((todo) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'completed' && todo.completed) ||
      (filter === 'pending' && !todo.completed)

    const matchesSearch = todo.title.toLowerCase().includes(normalizedSearch)

    return matchesFilter && matchesSearch
  })
}

export const {
  addTodo,
  updateTodo,
  deleteTodo,
  toggleCompleted,
  reorderTodos,
  setFilter,
  setSearchTerm,
  toggleTheme,
  clearToast,
} = todosSlice.actions

export const selectFilteredTodos = (state) =>
  applyFilters(state.todos.todos, state.todos.filter, state.todos.searchTerm)

export const selectTodoStats = (state) => {
  const todos = state.todos.todos
  const completed = todos.filter((todo) => todo.completed).length

  return {
    total: todos.length,
    completed,
    pending: todos.length - completed,
  }
}

export default todosSlice.reducer
