import { configureStore } from '@reduxjs/toolkit'
import todosReducer from './todosSlice'

const STORAGE_KEY = 'taskflow.todos'
const THEME_KEY = 'taskflow.theme'

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
})

store.subscribe(() => {
  const { todos, theme } = store.getState().todos
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  localStorage.setItem(THEME_KEY, theme)
})
