import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import FilterSection from '../components/FilterSection'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import ToastMessage from '../components/ToastMessage'
import { selectTodoStats } from '../redux/todosSlice'

function Dashboard() {
  const [editingTodo, setEditingTodo] = useState(null)
  const stats = useSelector(selectTodoStats)
  const theme = useSelector((state) => state.todos.theme)

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
  }, [theme])

  const completionRate = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0

  return (
    <main className="app-shell">
      <Navbar />

      <section className="dashboard-grid">
        <aside className="summary-panel">
          <div className="summary-card primary">
            <p className="eyebrow">Progress</p>
            <strong>{completionRate}%</strong>
            <div className="progress" role="progressbar" aria-label="Completion progress">
              <div className="progress-bar" style={{ width: `${completionRate}%` }}></div>
            </div>
          </div>

          <div className="metric-row">
            <div className="metric-card">
              <span>{stats.total}</span>
              <p>Total</p>
            </div>
            <div className="metric-card">
              <span>{stats.pending}</span>
              <p>Pending</p>
            </div>
            <div className="metric-card">
              <span>{stats.completed}</span>
              <p>Done</p>
            </div>
          </div>
        </aside>

        <section className="workspace-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Today</p>
              <h2>Plan, prioritize, finish</h2>
            </div>
            <SearchBar />
          </div>

          <TodoForm
            key={editingTodo?.id || 'new-todo'}
            editingTodo={editingTodo}
            onCancelEdit={() => setEditingTodo(null)}
          />

          <div className="toolbar-row">
            <FilterSection />
          </div>

          <TodoList onEdit={setEditingTodo} />
        </section>
      </section>

      <ToastMessage />
    </main>
  )
}

export default Dashboard
