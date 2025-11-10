import { createStore } from "redux";

const INITIAL_STATE = {
  count: 0,
};

const counterReducer = (state = INITIAL_STATE, action) => {
  if (action.type === "INCREMENT") {
    return {
      count: state.count + 1, 
    };
  } else if (action.type === "DECREMENT") {
    return {
      count: state.count - 1, 
    };
  }
  return state;  
};

const counterStore = createStore(counterReducer);

export default counterStore;
