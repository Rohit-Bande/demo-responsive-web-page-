import React, { useReducer } from "react";

const reducerFun = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;
    case "DECREMENT":
      return state - 1;
  }
};

const UseReducer = () => {
  const [state, dispatch] = useReducer(reducerFun, 0);

  return (
    <div>
      <div>count : {state}</div>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>Increamet</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>decrement</button>
    </div>
  );
};

export default UseReducer;
