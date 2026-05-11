import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../redux/todosSlice'

function Navbar() {
  const dispatch = useDispatch()
  const theme = useSelector((state) => state.todos.theme)

  return (
    <nav className="navbar dashboard-navbar">
      <div className="container-fluid px-0">
        <div className="d-flex align-items-center gap-3">
          <span className="brand-mark">
            <i className="bi bi-check2-square" aria-hidden="true"></i>
          </span>
          <div>
            <p className="eyebrow mb-1">Productivity Dashboard</p>
            <h1 className="navbar-title mb-0">TaskFlow</h1>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-icon"
          onClick={() => dispatch(toggleTheme())}
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
        >
          <i className={`bi ${theme === 'dark' ? 'bi-sun' : 'bi-moon-stars'}`} aria-hidden="true"></i>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
