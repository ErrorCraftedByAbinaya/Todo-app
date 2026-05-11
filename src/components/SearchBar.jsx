import { useDispatch, useSelector } from 'react-redux'
import { setSearchTerm } from '../redux/todosSlice'

function SearchBar() {
  const dispatch = useDispatch()
  const searchTerm = useSelector((state) => state.todos.searchTerm)

  return (
    <div className="search-control">
      <i className="bi bi-search" aria-hidden="true"></i>
      <input
        type="search"
        className="form-control"
        placeholder="Search tasks"
        value={searchTerm}
        onChange={(event) => dispatch(setSearchTerm(event.target.value))}
      />
    </div>
  )
}

export default SearchBar
