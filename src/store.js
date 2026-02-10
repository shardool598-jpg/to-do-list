// store.js
import { createStore, combineReducers } from "redux";
// Adjust the import path as necessary
import todoReducer from "./reducer/Todoreducer"; // Ensure the correct path to the reducer

const rootReducer = combineReducers({
  todos: todoReducer, // Note the key 'todos' matches `state.todos.list`
});

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ ? window.__REDUX_DEVTOOLS_EXTENSION__() : (f) => f // Add fallback for Redux DevTools
);

export default store;