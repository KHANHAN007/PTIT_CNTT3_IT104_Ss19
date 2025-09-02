import React, { useRef, useState } from "react";

export default function Ex02() {
  const [state, setState] = useState("");
  const countRender = useRef(0);
  countRender.current += 1;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setState(e.target.value);
  };

  return (
      <div>
          console.log({state};)
      <p>Component Render Counter</p>
      <label>Input: </label>
      <input type="text" onChange={handleChange} />
      <p>Component đã render: {countRender.current} lần</p>
    </div>
  );
}