import React from "react";
import Task from "./task"; // Ensure the import path and case match the actual file name

function Outputs({ todos , deleteTodo ,  index} ) {
  return (
    <>
    
        {todos.map((todo , index) => {
          return (<div className="output"><Task todo={todo} index={index} deleteTodo={deleteTodo}/></div>)
        })}

    
    </>
  );
}

export default Outputs;
