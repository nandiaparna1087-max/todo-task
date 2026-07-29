import TaskCard from "./TaskCard";

export default function TaskList({
  tasks,
  toggleTask,
  deleteTask,
}) {

  if (tasks.length === 0) {
  return <h3>No tasks found.</h3>;
}

  return (
    <div className="task-container">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}