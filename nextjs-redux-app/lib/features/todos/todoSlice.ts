import {createAppSlice} from "@/lib/createAppSlice";
import type {PayloadAction} from "@reduxjs/toolkit";


export interface Todo{
    id?:number;
    _id?:string;
    title:string;
    completed:boolean;
}
export interface TodoState {
    todos: Todo[];

}

const initialState: TodoState = {
    todos:[
        {
            "id": 1,
            "title": "Todo 1",
            "completed": false
        },
        {

            "id": 2,
            "title": "Todo 2",
            "completed": false
        },
        {

            "id": 3,
            "title": "Todo 3",
            "completed": false
        },
    ]
};
export const todoSlice = createAppSlice({
    name: "todo",
    // `createSlice` will infer the state type from the `initialState` argument
    initialState,
    // The `reducers` field lets us define reducers and generate associated actions
    reducers: (create) => ({
        addTodo: create.reducer((state,action: PayloadAction<Todo>) => {
            state.todos.push(action.payload);
        }),
        deleteTodo: create.reducer((state,action: PayloadAction<Todo>) => {
            state.todos = state.todos.filter(td=>td.id!==action.payload.id);
        }),
        updateTodo: create.reducer((state,action: PayloadAction<Todo>) => {
            state.todos = state.todos.map(td=>td.id==action.payload.id?action.payload:td);
        }),
        loadAllTodo: create.asyncThunk(
            async () => {
                console.log('fire async');
                const response = await fetch('https://jsonplaceholder.typicode.com/todos');
                const todos:Todo[] = await response.json();
                // The value we return becomes the `fulfilled` action payload
                console.log('returned ',todos);
                return todos;
            },
            {
                pending: (state) => {

                },
                fulfilled: (state, action) => {
                    console.log('run fullfilled ',action);
                    state.todos = action.payload;

                },
                rejected: (state) => {

                },
            },
        ),
    }),
    // You can define your selectors here. These selectors receive the slice
    // state as their first argument.
    selectors: {
        selectTodo: (state) => state.todos,

    },
});

// Action creators are generated for each case reducer function.
export const { addTodo,deleteTodo,updateTodo,loadAllTodo } = todoSlice.actions;

// Selectors returned by `slice.selectors` take the root state as their first argument.
export const { selectTodo } = todoSlice.selectors;

