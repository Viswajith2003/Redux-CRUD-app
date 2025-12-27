import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../Reducer";
import { Link } from "react-router-dom";

export default function Counter() {
  const dispatch = useDispatch();
  return (
    <div>
      {/* <h1>Counter :{count}</h1> */}
      <Link to="/res">
        <button onClick={() => dispatch(increment())}>Incre</button>
      </Link>
      <Link to="/res">
        <button onClick={() => dispatch(decrement())}>Decre</button>
      </Link>
      <Link to="/res">
        <button onClick={() => dispatch(reset())}>Reset</button>
      </Link>
    </div>
  );
}
