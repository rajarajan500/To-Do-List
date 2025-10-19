import React from "react";

function Task({ todo , index, deleteTodo}) {
  return (
    <>
      <h1
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          position: "relative",
          right: "300px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {todo}
      </h1>
      <div className="buttons" style={{ position: "relative", left: "300px" }}>
        <input type="checkbox" />
        <button onClick={() => deleteTodo(index)}>Delete</button>
      </div>
    </>
  );
}

export default Task;
