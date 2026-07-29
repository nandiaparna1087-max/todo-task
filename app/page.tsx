"use client";

import { useEffect, useState } from "react";

import FilterButtons from "./components/FilterButtons";
import TaskStats from "./components/TaskStats";
import TaskForm from "./components/TaskForm";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TaskList from "./components/TaskList";

type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: string;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Learn Next.js",
      description: "Complete Task Tracker Assignment",
      completed: false,
      priority: "High",
    },
    {
      id: 2,
      title: "Practice React",
      description: "Learn useState and Props",
      completed: true,
      priority: "Medium",
    },
  ]);

  const [filter, setFilter] = useState("All");

  useEffect(() => {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    setTasks(JSON.parse(savedTasks));
  }
}, []);

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  function toggleTask(id: number) {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  }

  function deleteTask(id: number) {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);
  }

  function addTask(newTask: {
  title: string;
  description: string;
  priority: string;
}) {
  const task: Task = {
    id: Date.now(),
    title: newTask.title,
    description: newTask.description,
    priority: newTask.priority,
    completed: false,
  };

  setTasks([...tasks, task]);
}

const filteredTasks = tasks.filter((task) => {
  if (filter === "Pending") return !task.completed;

  if (filter === "Completed") return task.completed;

  return true;
});

  return (
    <main className="container">
      <Header />

      <TaskStats tasks={tasks} />

      <FilterButtons
        filter={filter}
        setFilter={setFilter}
      />

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />

      <Footer />
    </main>
  );
}