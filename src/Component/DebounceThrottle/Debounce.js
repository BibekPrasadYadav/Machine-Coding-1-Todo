import React, { useState } from "react";
import { useDebounce } from "./useDebounce";

export default function Debounce() {
  const [query, setQuery] = useState("");

  // const search = (val, age)=>{
  //   console.log("Searching for:", val, age);
  // }
  // const handleSearch = useDebounce(search, 500);

  const search = (value) => {
    console.log(value);
  };

  const handleSearch = useDebounce(search, 500);

  return (
    <input
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        handleSearch(e.target.value, 500);
      }}
      placeholder="Search..."
    />
  );
}
