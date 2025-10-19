import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Inputs from "./components/inputs";
import Outputs from "./components/Outputs";

function App() {
  const [inputAvailable, setInputAvailable] = useState("");
  const [todos, setTodos] = useState([]);
  function handleChange(e) {
    setInputAvailable(e.target.value);
  }

  function handletodo() {
    if (inputAvailable !== "") {
      setTodos((prevTodos) => [...prevTodos, inputAvailable]);
      setInputAvailable("");
    }
  }
  function deleteTodo(index) {
    setTodos((prevTodos) => prevTodos.filter((prevTodo, i) => i !== index));
  }
  console.log(todos);
  return (
    <>
      <h1>ToDo List</h1>

      <Inputs
        inputAvailable={inputAvailable}
        handleChange={handleChange}
        handletodo={handletodo}
      />
      <Outputs todos={todos} deleteTodo={deleteTodo} />
    </>
  );
}

export default App;
