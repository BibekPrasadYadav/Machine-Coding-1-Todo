export default function TodoList({
  todo,
  deleteTodo,
  setIsUpdate,
  setUpdateId,
  toggleChange,
}) {
  const handleDelete = (id) => {
    deleteTodo(id);
  };
  const handleUpdate = (id) => {
    setIsUpdate(true);
    setUpdateId(id);
  };

  const handleCheckBox = (e, id) => {
    setUpdateId(id);
    toggleChange(id, e.target.checked);
  };
  return (
    <div>
      <ul>
        {todo?.map((data) => (
          <div style={{ display: "flex", flexDirection: "row", gap: 4 }}>
            <div>{data?.title}</div>
            <div>{data?.id}</div>
            <div>{String(data?.completed)}</div>
            <button onClick={() => handleDelete(data?.id)}>Delete</button>
            <button onClick={() => handleUpdate(data?.id)}>Update</button>
            <input
              type="checkbox"
              checked={data?.completed}
              onChange={(e) => handleCheckBox(e, data?.id)}
            />
          </div>
        ))}
      </ul>
    </div>
  );
}
