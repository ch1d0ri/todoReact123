import { RootState } from '../store/store';

import { useSelector } from 'react-redux'
import { useAppDispatch } from '../hooks/redux';
import { setFilter } from '../store/filterSlice';
import './TodoFilter.css'
export const TodoFilter = () => {
    const filter = useSelector((state:RootState) => state.filter)
    const dispatch = useAppDispatch();
  return (
    <div className='TodoFilter'>
        <button className={`TodoFilter-button ${filter==='all' ? 'active' : ''}`}  onClick={() => dispatch(setFilter('all'))}>Все</button>
        <button className={`TodoFilter-button ${filter==='active' ? 'active' : ''}`} onClick={() => dispatch(setFilter('active'))}>Активные</button>
        <button className={`TodoFilter-button ${filter === 'completed' ? 'active' : ''}`}onClick={() => dispatch(setFilter('completed'))}>Завершенные</button>
    </div>
  )
}
