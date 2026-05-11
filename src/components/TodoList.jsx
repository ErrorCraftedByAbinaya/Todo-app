import { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { reorderTodos, selectFilteredTodos } from '../redux/todosSlice'
import EmptyState from './EmptyState'
import TodoItem from './TodoItem'

function TodoList({ onEdit }) {
  const dispatch = useDispatch()
  const todos = useSelector(selectFilteredTodos)
  const dragItem = useRef(null)
  const dragOverItem = useRef(null)

  const handleDragEnd = () => {
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
      dispatch(reorderTodos({ sourceIndex: dragItem.current, destinationIndex: dragOverItem.current }))
    }

    dragItem.current = null
    dragOverItem.current = null
  }

  if (!todos.length) {
    return <EmptyState />
  }

  return (
    <div className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index}
          onEdit={onEdit}
          onDragStart={(itemIndex) => {
            dragItem.current = itemIndex
          }}
          onDragEnter={(itemIndex) => {
            dragOverItem.current = itemIndex
          }}
          onDragEnd={handleDragEnd}
        />
      ))}
    </div>
  )
}

export default TodoList
