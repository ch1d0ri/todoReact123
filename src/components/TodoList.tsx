import { useState } from 'react';
import { useAppDispatch } from '../hooks/redux';
import {
  clearCompleted,
  removeTodo,
  Todo,
  toggleTodo,
  updateTodo
} from '../store/TodoSlice';
import { RootState } from '../store/store';
import { useSelector } from 'react-redux';
import './TodoList.css';

export const TodoList = () => {
  const dispatch = useAppDispatch();

  const todos = useSelector((state: RootState) => {
    const filter = state.filter;
    const searchQuery = state.search.toLowerCase();

    return state.todos
      .filter((todo: Todo) => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
      })
      .filter((todo: Todo) => todo.text.toLowerCase().includes(searchQuery));
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedText, setEditedText] = useState('');

  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditedText(todo.text);
  };

  const handleSave = (id: string) => {
    if (editedText.trim()) {
      dispatch(updateTodo({ id, newText: editedText }));
      setEditingId(null);
    }
  };

  return (
    <div className="TodoList-container">
      <button onClick={() => dispatch(clearCompleted())} className="TodoList-clear">
        Очистить выполненное
      </button>

      <ul className="TodoList">
        {todos.map((todo) => (
          <li key={todo.id} className="TodoList-item">
            {editingId === todo.id ? (
              <div className="TodoList-edit-mode">
                <input
                  type="text"
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="TodoList-edit-input"
                />
                <button onClick={() => handleSave(todo.id)} className="TodoList-save-button">
                  🗸
                </button>
              </div>
            ) : (
              <>
                <div className="TodoList-view-mode">
                  <label className="TodoList-checkbox-container">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => dispatch(toggleTodo(todo.id))}
                      className="TodoList-checkbox"
                    />
                    <span className="TodoList-custom-checkbox" />
                  </label>
                  <p
                    className={`TodoList-text ${todo.completed ? 'completed' : ''}`}
                    style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
                  >
                    {todo.text}
                  </p>
                </div>
                <div className="TodoList-actions">
                  <button onClick={() => handleEdit(todo)} className="TodoList-action-button edit">
                    <img src="/src/icons/edit.png" alt="Редактировать" />
                  </button>
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="TodoList-action-button delete"
                  >
                    <img src="/src/icons/trash.png" alt="Удалить" />
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};