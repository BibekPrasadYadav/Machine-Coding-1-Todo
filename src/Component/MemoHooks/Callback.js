import React, { useState } from "react";
import { useCallback } from "react";

const Button = React.memo(({ onClick, text }) => {
  alert(`Child ${text} button rendered`);
  return <button onClick={onClick}>{text}</button>;
});

export default function Callback() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const handleButtonClick1 = useCallback(() => {
    setCount1((prev) => prev + 1);
  }, []);

  const handleButtonClick2 = useCallback(() => {
    setCount2((prev) => prev + 1);
  }, []);

  alert("Parent rendered");
  return (
    <>
      <div>useCallback</div>
      <div>{count1}</div>
      <div>{count2}</div>
      <Button onClick={handleButtonClick1} text={"button1"} />
      <Button onClick={handleButtonClick2} text={"button2"} />
    </>
  );
}
