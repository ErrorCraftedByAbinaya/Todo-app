import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearToast } from '../redux/todosSlice'

function ToastMessage() {
  const dispatch = useDispatch()
  const toast = useSelector((state) => state.todos.toast)

  useEffect(() => {
    if (!toast) return undefined

    const timer = window.setTimeout(() => {
      dispatch(clearToast())
    }, 2600)

    return () => window.clearTimeout(timer)
  }, [dispatch, toast])

  if (!toast) return null

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      <div className={`app-toast toast-${toast.variant}`}>
        <i className="bi bi-bell" aria-hidden="true"></i>
        <span>{toast.message}</span>
        <button type="button" className="btn-close" onClick={() => dispatch(clearToast())} aria-label="Close"></button>
      </div>
    </div>
  )
}

export default ToastMessage
