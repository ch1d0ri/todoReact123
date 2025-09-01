
import { useState } from 'react'
import './App.css'
import { TodoFilter } from './components/TodoFilter'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { TodoSearch } from './components/TodoSearch'

function App() {

  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  return (
  <div className='App' data-theme={theme}>
    <button onClick={toggleTheme} className="ThemeToggle">
      <img src='/src/icons/theme.png'/>
    </button>
    <TodoForm/>
    <TodoSearch/>
    <TodoFilter/>
    <TodoList/>
  </div>
  )
}

export default App
