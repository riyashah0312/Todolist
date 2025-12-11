import React, { useEffect, useState } from "react";

export default function Card() {
  const [state, setState] = useState("https://cdn.pixabay.com/photo/2018/01/14/23/12/nature-3082832_1280.jpg");

  useEffect(() => {
    console.log("mount or update phase");

    return () => {
      alert("unmount phase");
    };
  }, [state]);

  return (
    <div>
      <h1>Card Comp</h1>

      <img src={state} alt="" />

      <button onClick={() => setState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFGBLbstbyUxqNFYqD4CZV_cHOunpuLI4B9qcz-mXDrMZe1hlN0P5cTXfXVNKqKtLFJ-M&usqp=CAU")}>
        Show Image
      </button>
    </div>
  );
}
//life cycle has three phase:
//mount phase
//unmount phase
//update