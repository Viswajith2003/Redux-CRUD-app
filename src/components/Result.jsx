import React from "react";
import { useSelector } from "react-redux";

export default function Result() {
  const count = useSelector((state) => state.counter.value);
  return (
    <div>
      <h1>Counter :{count}</h1>
    </div>
  );
}
