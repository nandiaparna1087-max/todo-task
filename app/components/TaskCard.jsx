export default function TaskCard({
  task,
  toggleTask,
  deleteTask,
}) {
  return (
    <div className="task-card">
      <h2
        style={{
          textDecoration: task.completed
            ? "line-through"
            : "none",
        }}
      >
        {task.title}
      </h2>

      <p>{task.description}</p>

      <p>
        <strong>Status:</strong>{" "}
        {task.completed ? "✅ Completed" : "⏳ Pending"}
      </p>

      <p>
        <strong>Priority:</strong> {task.priority}
      </p>

      <button onClick={() => toggleTask(task.id)}>
        {task.completed
          ? "Mark Pending"
          : "Mark Completed"}
      </button>

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}