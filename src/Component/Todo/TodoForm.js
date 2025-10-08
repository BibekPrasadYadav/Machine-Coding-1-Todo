import { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [title, setTitle] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(title);
    setTitle("");
  };
  const handleInputChange = (e) => {
    setTitle(e.target.value);
  };
  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column" }}
    >
      <textarea value={title} onChange={handleInputChange} />
      <button style={{ width: "30vw", alignSelf: "center", marginTop: 4 }}>
        Submit
      </button>
    </form>
  );
}
