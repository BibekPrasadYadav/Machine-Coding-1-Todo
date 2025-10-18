import { useState } from "react";
import "./style.css";
import Profile from "./Profile";
import Interest from "./Interest";
import Setting from "./Setting";

export default function TabForm() {
  const tabs = [
    { id: 0, title: "Profile", value: "profile" },
    { id: 1, title: "Interest", value: "interest" },
    { id: 2, title: "Setting", value: "setting" },
  ];

  const [formValue, setFormValue] = useState({});
  console.log(formValue, "selectedTab");

  const [selectedTab, setSelectedTab] = useState(tabs?.[0]?.value);

  const handleTabChange = (value) => {
    setSelectedTab(value);
  };

  const TabComponent = {
    profile: Profile,
    interest: Interest,
    setting: Setting,
  };
  const SelectedTabComponent = TabComponent[selectedTab];
  const handleNext = () => {
    const id = tabs?.find((tab) => tab?.value === selectedTab)?.id;
    console.log(id);
    handleTabChange();
  };
  return (
    <div className="main-contaner">
      <div className="tab-container">
        {tabs?.map((tab) => (
          <div
            className={`tab ${selectedTab === tab?.value ? "selected" : ""}`}
            key={tab?.id}
            onClick={() => handleTabChange(tab?.value)}
          >
            {tab?.title}
          </div>
        ))}
      </div>
      <div>
        <SelectedTabComponent
          formValue={formValue}
          setFormValue={setFormValue}
          handleTabChange={handleTabChange}
        />
      </div>
      <div className="button">
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
}
