import React from "react";


function Inputs({inputAvailable, handleChange, handletodo}) {
  return (
    <div className="input">
      <input type="text" value={inputAvailable} onChange={handleChange}></input>
      <button onClick={handletodo}>Add</button>
    </div>
  );
}

export default Inputs;
