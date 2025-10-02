import "./styles.css";
import TodoForm from "./TodoForm";
import TodoUpdateForm from "./TodoUpdateForm";
import TodoList from "./TodoList";
import { useState, useEffect } from "react";
export default function App() {
  const [todo, setTodo] = useState(() => {
    return JSON.parse(localStorage.getItem("todo")) || [];
  });
  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));
  }, [todo]);
  const [isUpdate, setIsUpdate] = useState(false);
  const [updateId, setUpdateId] = useState(null);
  const addTodo = (title) => {
    const newTodo = { id: Date.now(), title, completed: false };
    setTodo([...todo, newTodo]);
  };
  const deleteTodo = (id) => {
    const updatedTodo = todo?.filter((data) => data?.id !== id);
    setTodo(updatedTodo);
  };
  const updateTodo = (id, newTitle) => {
    console.log(todo, "updateTodo");
    console.log(id, "updateTodo", newTitle);
    const updated = todo?.map((data) =>
      data?.id === id ? { ...data, title: newTitle } : data
    );
    setTodo(updated);
  };

  const toggleChange = (id, status) => {
    const updated = todo?.map((data) =>
      data?.id === id ? { ...data, completed: status } : data
    );
    setTodo(updated);
  };

  return (
    <div className="App">
      {!isUpdate ? (
        <TodoForm addTodo={addTodo} />
      ) : (
        <TodoUpdateForm
          updateForm={updateTodo}
          todo={todo}
          updateId={updateId}
        />
      )}

      <TodoList
        todo={todo}
        deleteTodo={deleteTodo}
        setIsUpdate={setIsUpdate}
        setUpdateId={setUpdateId}
        toggleChange={toggleChange}
      />
    </div>
  );
}
