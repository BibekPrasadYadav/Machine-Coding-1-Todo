import { useState, useEffect, useRef } from "react";

export default function Stopwatch() {
  const [count, setCount] = useState(0);
  let timeRef = useRef(null);
  const handleStart = () => {
    timeRef.current = setInterval(() => {
      setCount((count) => count + 1);
    }, 1000);
  };
  const handleStop = () => {
    clearInterval(timeRef.current);
    timeRef.current = null;
  };
  useEffect(() => {
    console.log("running");
  });
  return (
    <>
      <div>{count}</div>
      <button onClick={handleStart}>start</button>
      <br />
      <button onClick={handleStop}>stop</button>
    </>
  );
}
