export default function Interest({ data, setData, error }) {
  const { interest } = data;
  const handleChange = (e) => {
    const { checked, name } = e.target;
    setData((prev) => ({
      ...prev,
      interest: checked
        ? [...prev?.interest, name]
        : prev?.interest?.filter((i) => i !== name),
    }));
  };
  return (
    <div className="profile-container">
      <div>Profile</div>
      <div className="checkbox-container">
        <input
          name="coding"
          type="checkbox"
          value={interest?.includes("coding")}
          onChange={handleChange}
        ></input>
        <label>Coding :</label>
      </div>

      <div className="checkbox-container">
        <input
          name="javascript"
          type="checkbox"
          value={interest?.includes("javascript")}
          onChange={handleChange}
        ></input>
        <label>Javascript :</label>
      </div>

      <div className="checkbox-container">
        <input
          name="music"
          type="checkbox"
          value={interest?.includes("javascript")}
          onChange={handleChange}
        ></input>
        <label>Music :</label>
      </div>
      {error?.interest && <p>{error.interest}</p>}
    </div>
  );
}
