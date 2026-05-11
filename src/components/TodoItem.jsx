import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteTodo, toggleCompleted } from '../redux/todosSlice'

const priorityClass = {
  High: 'danger',
  Medium: 'warning',
  Low: 'success',
}

function TodoItem({ todo, index, onEdit, onDragStart, onDragEnter, onDragEnd }) {
  const dispatch = useDispatch()
  const [loadingAction, setLoadingAction] = useState('')

  const runWithLoading = (actionName, callback) => {
    setLoadingAction(actionName)
    window.setTimeout(() => {
      callback()
      setLoadingAction('')
    }, 300)
  }

  const handleDelete = () => {
    if (!window.confirm(`Delete "${todo.title}"?`)) return
    runWithLoading('delete', () => dispatch(deleteTodo(todo.id)))
  }

  return (
    <article
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      draggable
      onDragStart={() => onDragStart(index)}
      onDragEnter={() => onDragEnter(index)}
      onDragEnd={onDragEnd}
      onDragOver={(event) => event.preventDefault()}
    >
      <button
        type="button"
        className={`status-toggle ${todo.completed ? 'checked' : ''}`}
        onClick={() => runWithLoading('toggle', () => dispatch(toggleCompleted(todo.id)))}
        aria-label={todo.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        {loadingAction === 'toggle' ? (
          <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
        ) : (
          <i className={`bi ${todo.completed ? 'bi-check-lg' : 'bi-circle'}`} aria-hidden="true"></i>
        )}
      </button>

      <div className="todo-content">
        <div className="d-flex flex-wrap align-items-center gap-2">
          <h3>{todo.title}</h3>
          <span className={`badge text-bg-${priorityClass[todo.priority]}`}>{todo.priority}</span>
        </div>
        <div className="todo-meta">
          <span>
            <i className="bi bi-calendar3" aria-hidden="true"></i>
            {todo.dueDate || 'No due date'}
          </span>
          <span>
            <i className="bi bi-grip-vertical" aria-hidden="true"></i>
            Drag to sort
          </span>
        </div>
      </div>

      <div className="todo-actions">
        <button type="button" className="btn btn-soft" onClick={() => onEdit(todo)} aria-label="Edit todo" title="Edit">
          <i className="bi bi-pencil" aria-hidden="true"></i>
        </button>
        <button type="button" className="btn btn-soft danger" onClick={handleDelete} aria-label="Delete todo" title="Delete">
          {loadingAction === 'delete' ? (
            <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
          ) : (
            <i className="bi bi-trash3" aria-hidden="true"></i>
          )}
        </button>
      </div>
    </article>
  )
}

export default TodoItem
