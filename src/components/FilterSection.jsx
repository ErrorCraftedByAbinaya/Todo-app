import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '../redux/todosSlice'

const filters = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
]

function FilterSection() {
  const dispatch = useDispatch()
  const activeFilter = useSelector((state) => state.todos.filter)

  return (
    <div className="filter-tabs" role="group" aria-label="Todo filters">
      {filters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          className={`filter-tab ${activeFilter === filter.key ? 'active' : ''}`}
          onClick={() => dispatch(setFilter(filter.key))}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default FilterSection
