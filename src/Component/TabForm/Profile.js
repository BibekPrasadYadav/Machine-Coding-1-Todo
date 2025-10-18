export default function Profile({ formValue, setFormValue }) {
  const Input = [
    { id: 0, title: "Name", type: "text", value: "name" },
    { id: 1, title: "Age", type: "number", value: "age" },
    { id: 2, title: "Email", type: "email", value: "email" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div>
      <div className="profile-container">
        {Input?.map((input) => (
          <input
            name={input?.value}
            type={input?.type}
            placeholder={input?.title}
            value={formValue[input?.value]}
            onChange={handleInputChange}
          />
        ))}
      </div>
    </div>
  );
}
