import Profile from "./Profile";
import Interest from "./Interest";
import Setting from "./Setting";
import "./style.css";
import { useState } from "react";
export default function TabForm() {
  const [selectedTab, setSelectedTab] = useState(0);
  console.log(selectedTab, "selectedTab");
  const [error, setError] = useState({});
  const [data, setData] = useState({
    name: "",
    age: 0,
    email: "",
    interest: [],
    setting: "dark",
  });

  console.log(data, "allData");
  const tabs = [
    {
      name: "Profile",
      component: Profile,
      validate: () => {
        let error = {};
        let flag = true;
        if (!data?.name || data?.name?.trim() === "") {
          error.name = "Name is required";
          flag = false;
        }
        if (!data?.age) {
          error.age = "Age is required";
          flag = false;
        }
        if (!data?.email) {
          error.email = "Email is required";
          flag = false;
        }

        setError(error);
        return flag;
      },
    },
    {
      name: "Interest",
      component: Interest,
      validate: () => {
        let error = {};
        let flag = true;

        if (data?.interest?.length === 0) {
          error.interest = "Atleast one selection is required";
          flag = false;
        }

        setError(error);
        return flag;
      },
    },
    {
      name: "Setting",
      component: Setting,
      validate: () => {
        let error = {};

        if (!data?.setting) {
          error.interest = "Atleast one selection is required";
        }

        setError(error);
        return !data?.setting;
      },
    },
  ];

  const handleTabClick = (value) => {
    // console.log(tabs[value].validate(), "tabs");
    // if (tabs[value]?.validate()) {
    setSelectedTab(value);
    // }
  };

  const ActiveComponent = tabs[selectedTab]?.component;
  return (
    <>
      <div className="tab-container">
        {tabs?.map((tab, index) => (
          <div
            className={`tab ${selectedTab === index ? "selected" : ""}`}
            key={index}
            onClick={() => handleTabClick(index)}
          >
            {tab?.name}
          </div>
        ))}
      </div>
      <div className="tab-component">
        <ActiveComponent data={data} setData={setData} error={error} />
      </div>
      <button>Submit</button>
    </>
  );
}
