export default function Setting({ data, setData }) {
  const { setting } = data;
  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      setting: e.target.name,
    }));
  };
  return (
    <div className="profile-container">
      <div>Setting</div>
      <div className="checkbox-container">
        <label>Dark :</label>
        <input
          name="dark"
          type="radio"
          checked={setting === "dark"}
          onChange={handleChange}
        ></input>
      </div>

      <div className="checkbox-container">
        <label>Light :</label>
        <input
          name="light"
          type="radio"
          checked={setting === "light"}
          onChange={handleChange}
        ></input>
      </div>
    </div>
  );
}
