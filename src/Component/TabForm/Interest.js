export default function Profile({ formValue, setFormValue }) {
  const Coding = [
    { id: 0, title: "Javascript", type: "checkbox", value: "javascript" },
    { id: 1, title: "Python", type: "checkbox", value: "python" },
    { id: 2, title: "Nodejs", type: "checkbox", value: "nodejs" },
  ];

  const Other = [
    { id: 0, title: "Music", type: "checkbox", value: "music" },
    { id: 1, title: "Sports", type: "checkbox", value: "sports" },
    { id: 2, title: "Acting", type: "checkbox", value: "acting" },
  ];

  const handleCheckbox = (e, topic) => {
    setFormValue((prev) => {
      console.log(prev, "form");
      const previousTopic = prev[topic] || [];
      return {
        ...prev,
        [topic]: e.target.checked
          ? [...previousTopic, e.target.name]
          : previousTopic?.filter((item) => item != e.target.name),
      };
    });
  };

  return (
    <div>
      <div className="profile-container">
        <div>Coding</div>
        {Coding?.map((input) => (
          <div className="checkbox">
            <input
              name={input?.value}
              type={input?.type}
              value={formValue[input?.value]}
              onChange={(e) => handleCheckbox(e, "coding")}
            />
            <div>{input?.title}</div>
          </div>
        ))}

        <div>Other</div>
        {Other?.map((input) => (
          <div className="checkbox">
            <input
              name={input?.value}
              type={input?.type}
              value={formValue[input?.value]}
              onChange={(e) => handleCheckbox(e, "other")}
            />
            <div>{input?.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
