import { useMemo } from "react";
import { useState } from "react";

export default function MemoHooks() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const isEven = useMemo(() => {
    let i = 0;
    while (i < 1000000000) i++;
    return count % 2 == 0;
  }, [count]);

  const inCrementBy2 = () => {
    setCount2(count2 + 2);
  };
  return (
    <>
      <button onClick={increment}>Increment</button>
      <div>{count}</div>
      <div>{isEven ? "even" : "odd"}</div>
      <div>{count2}</div>
      <button onClick={inCrementBy2}>Increment By 2</button>
    </>
  );
}
