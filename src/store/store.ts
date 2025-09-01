import { combineReducers, configureStore } from '@reduxjs/toolkit';
import todoReducer from './TodoSlice';
import filterReducer from './filterSlice';
import searchReducer from './searchSlice';

// Функция для загрузки состояния из localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('appState');
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState); // Возвращаем всё состояние
  } catch (err) {
    console.error('Ошибка при загрузке состояния из localStorage:', err);
    return undefined;
  }
};

// Функция для сохранения состояния в localStorage
const saveState = (state: RootState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('appState', serializedState); // Сохраняем всё состояние
  } catch (err) {
    console.error('Ошибка при сохранении состояния в localStorage:', err);
  }
};

// Объединяем редюсеры
const rootReducer = combineReducers({
  todos: todoReducer,
  filter: filterReducer,
  search: searchReducer,
});

// Загружаем состояние из localStorage
const preloadedState = loadState();

// Создаем Redux Store
export const store = configureStore({
  reducer: rootReducer,
  preloadedState: preloadedState, // Загружаем всё состояние
});

// Подписываемся на изменения состояния и сохраняем их в localStorage
store.subscribe(() => {
  saveState(store.getState());
});

// Типизация
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;