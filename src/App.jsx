import { useState } from "react";
import "./App.css";

function App() {
  // State to store all tasks
  const [tasks, setTasks] = useState([]);
  // State to track the current input value
  const [inputValue, setInputValue] = useState("");

  function handleAdd() {
    if (inputValue.trim() === "") return; // ignore empty input

    // Create a new array with the new task added
    setTasks([...tasks, inputValue]);

    // Clear input field
    setInputValue("");
  }

  return (
    <>
      <h1>To Do:</h1>
      <p>Add Item :</p>
      <input
        type="text"
        name="task"
        id="one"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleAdd}>Add Item</button>

      {/* Displaying all tasks */}
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
