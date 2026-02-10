// reducer.js
import { ADD_TODO, DELETE_TODO } from "../action/index";

const initialState = {
  list: [],
};

  const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        list: [...state.list, action.payload],
      };

    case DELETE_TODO:
      return {
        ...state,
        list: state.list.filter((item) => item.id !== action.payload),
      };

    default:
      return state;
  }
};




export default todoReducer;