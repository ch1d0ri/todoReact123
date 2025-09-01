
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { setSearchQuery } from '../store/searchSlice';
import './TodoSearch.css'
export const TodoSearch = () => {
    const dispatch = useAppDispatch();
    const searchQuery = useAppSelector((state) => state.search)
  return (
    <input
        type='text'
        placeholder='Поиск задач'
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        className="TodoSearch-input"
    />

  )
}
