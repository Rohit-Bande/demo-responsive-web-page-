import React, { useEffect, useState } from "react";

const Practice = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouceTerm, setDebounceTerm] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setDebounceTerm(searchTerm);
    }, 500);

    return () => clearInterval(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (debouceTerm) {
      console.log("serach for", debouceTerm);
    }
  }, [debouceTerm]);

  function groupBy(arr, key) {
    return arr.reduce((acc, obj) => {
      let value = obj[key];
      console.log(value);

      if (!acc[value]) acc[value] = [];
      acc[value].push(obj);
      return acc;
    }, {});
  }

  const data = [
    { type: "fruit", name: "apple" },
    { type: "vegetable", name: "carrot" },
    { type: "fruit", name: "banana" },
  ];

  console.log(groupBy(data, "type"));

  return (
    <div>
      <input
        type="text"
        placeholder="Search here...."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default Practice;
