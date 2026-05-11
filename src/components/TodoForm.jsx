import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo, updateTodo } from '../redux/todosSlice'

const initialForm = {
  title: '',
  dueDate: '',
  priority: 'Medium',
}

function TodoForm({ editingTodo, onCancelEdit }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState(editingTodo || initialForm)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return

    setIsLoading(true)

    window.setTimeout(() => {
      if (editingTodo) {
        dispatch(updateTodo({ ...form, id: editingTodo.id }))
        onCancelEdit()
      } else {
        dispatch(addTodo(form))
        setForm(initialForm)
      }

      setIsLoading(false)
    }, 450)
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="row g-3 align-items-end">
        <div className="col-12 col-lg-5">
          <label className="form-label" htmlFor="todo-title">
            Task
          </label>
          <input
            id="todo-title"
            name="title"
            type="text"
            className="form-control"
            placeholder="Plan sprint review"
            value={form.title}
            onChange={handleChange}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-3">
          <label className="form-label" htmlFor="todo-due-date">
            Due date
          </label>
          <input
            id="todo-due-date"
            name="dueDate"
            type="date"
            className="form-control"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="col-12 col-sm-6 col-lg-2">
          <label className="form-label" htmlFor="todo-priority">
            Priority
          </label>
          <select
            id="todo-priority"
            name="priority"
            className="form-select"
            value={form.priority}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div className="col-12 col-lg-2 d-flex gap-2">
          <button type="submit" className="btn btn-primary flex-grow-1" disabled={isLoading || !form.title.trim()}>
            {isLoading ? (
              <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
            ) : (
              <i className={`bi ${editingTodo ? 'bi-check2' : 'bi-plus-lg'}`} aria-hidden="true"></i>
            )}
            <span>{editingTodo ? 'Save' : 'Add'}</span>
          </button>
          {editingTodo && (
            <button type="button" className="btn btn-outline-secondary" onClick={onCancelEdit} aria-label="Cancel edit">
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

export default TodoForm
