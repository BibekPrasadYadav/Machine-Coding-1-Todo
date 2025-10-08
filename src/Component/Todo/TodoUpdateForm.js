import { useState, useEffect } from "react";

export default function TodoUpdateForm({ updateForm, todo, updateId }) {
  const [title, setTitle] = useState("");
  useEffect(() => {
    const selectedTitle = todo?.find((data) => data?.id === updateId);
    setTitle(selectedTitle?.title);
  }, [todo]);
  const handleSubmit = (e) => {
    e.preventDefault();
    updateForm(updateId, title);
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
        Update
      </button>
    </form>
  );
}
