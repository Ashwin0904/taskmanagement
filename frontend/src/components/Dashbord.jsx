import { useEffect, useState } from "react";
import "./Dashboard.css";
import TaskPieChart from "./TaskPieChart";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:3333/dashboard", {
      headers: {
        Authorization: token || "",
      },
    })
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.log(err));
  }, [token]);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="dashboard-right">
      <h2>Dashboard</h2>

      <div className="cards">
        <div>Total Tasks: {data.totalTasks}</div>
        <div>Pending: {data.pendingTasks}</div>
        <div>Completed: {data.completedTasks}</div>
      </div>
      
      <h2>Priority</h2>

      <div className="priority">
        <div className="high">High: {data.priority.high}</div>
        <div className="medium">Medium: {data.priority.medium}</div>
        <div className="low">Low: {data.priority.low}</div>
      </div>

      <div className="chart-card">
        <h3>Task Distribution</h3>
        <TaskPieChart
          pending={data.pendingTasks}
          completed={data.completedTasks}
        />
      </div>
    </div>
  );
};

export default Dashboard;
