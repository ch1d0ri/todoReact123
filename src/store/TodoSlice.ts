

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

const initialState: Todo[] = []

const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTodo: (state, action:PayloadAction<string>) => {
            const newTodo: Todo = {
                id: Date.now().toString(),
                text: action.payload,
                completed: false,
            }
            state.push(newTodo)
        },
        removeTodo: (state,action:PayloadAction<string>) =>{
            return state.filter( (todo) => todo.id !== action.payload)
        },
        updateTodo: (state, action:PayloadAction<{id: string; newText: string}>) =>{
            return state.map((todo) =>
            todo.id === action.payload.id
            ? {...todo, text: action.payload.newText}
            : todo
        );
        },
        toggleTodo: (state,action:PayloadAction<string>) => {
            return state.map((todo) => 
                todo.id === action.payload
                    ? {...todo, completed: !todo.completed}
                    : todo
            )
        },
        clearCompleted: (state) => {
            return state.filter((todo) => !todo.completed)
        }
    
    }
})
export const {addTodo, removeTodo, updateTodo, toggleTodo, clearCompleted} = todoSlice.actions;
export default todoSlice.reducer;