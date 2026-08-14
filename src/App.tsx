import React, { useState } from "react";
import { GiHornedHelm } from "react-icons/gi";
import { AiOutlinePlus, AiOutlineClose } from "react-icons/ai";
import "./index.css";

interface Task {
  text: string;
  completed: boolean;
  id: number;
  date: number;
  day: number;
  month: number;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [input, setInput] = useState<string>("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const now = new Date();
    const addTask: Task = {
      id: Math.floor(Math.random() * 1000),
      text: input,
      completed: false,
      date: now.getDate(),
      day: now.getDay(),
      month: now.getMonth(),
    };

    setTasks([...tasks, addTask]);
    setInput("");
  };

  ///Delete Task
  const deleteTask = (id: number) => {
    let filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
    console.log("task deleted");
  };

  //Completed task
  const toggleComplete = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const date = new Date();
  console.log(date.toDateString());
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <>
      <div className="app">
        <div className="container">
          <h1 className="header">
            <GiHornedHelm /> Pacheco-powerList
          </h1>

          <div className="date">
            <p>{days[date.getDay()]}</p>
            <p>
              {months[date.getMonth()]} {date.getDate()}, {date.getFullYear()}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-input">
              <AiOutlinePlus className="icon" />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter a task"
                type="text"
              />
            </div>
          </form>

          <div>
            {tasks.map((task) => (
              <div
                key={task.id}
                onDoubleClick={() => toggleComplete(task.id)}
                className={`task-row ${task.completed ? "completed" : ""}`}
              >
                <p>{task.text}</p>
                <AiOutlineClose
                  className="icon"
                  onClick={() => deleteTask(task.id)}
                />
              </div>
            ))}
          </div>
          <p>{tasks.length < 1 ? "No tasks" : `Tasks: ${tasks.length}`}</p>
        </div>
      </div>
    </>
  );
}

export default App;
