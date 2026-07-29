export default function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  return (
    <div className="stats">
      <div className="stat-box">
        <h3>{total}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-box">
        <h3>{completed}</h3>
        <p>Completed</p>
      </div>

      <div className="stat-box">
        <h3>{pending}</h3>
        <p>Pending</p>
      </div>
    </div>
  );
}