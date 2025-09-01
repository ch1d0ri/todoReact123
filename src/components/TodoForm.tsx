import React, { useState } from 'react'

import { addTodo } from '../store/TodoSlice';
import { useAppDispatch } from '../hooks/redux';
import './FormStyle.css'




export const TodoForm = () => {
  const [text,setText] = useState("");
  const dispatch = useAppDispatch();
  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(text.trim()){
        dispatch(addTodo(text))
        setText('')
    }
  }
  return (
    <form onSubmit={handleSubmit} className="TodoForm">
        <input placeholder='Введите задачу'
               type='text'
               value={text}
               onChange={(e) => setText(e.target.value)}
               className="TodoForm-input"/>
        <button type="submit" className="TodoForm-button">
          <img src='/src/icons/add.png'/>
        </button>
    </form>
  )
}
