export default function Profile({ data, setData, error }) {
  const { name, age, email } = data;
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div className="profile-container">
      <div>Profile</div>
      <div className="input-container">
        <label>Name :</label>
        <input
          name="name"
          type="text"
          value={name}
          onChange={handleChange}
        ></input>
        {error?.name && <p>{error.name}</p>}
      </div>

      <div className="input-container">
        <label>Age :</label>
        <input
          name="age"
          type="number"
          value={age}
          onChange={handleChange}
        ></input>
        {error?.age && <p>{error.age}</p>}
      </div>

      <div className="input-container">
        <label>Email :</label>
        <input
          name="email"
          type="email"
          value={email}
          onChange={handleChange}
        ></input>
        {error?.email && <p>{error.email}</p>}
      </div>
    </div>
  );
}
