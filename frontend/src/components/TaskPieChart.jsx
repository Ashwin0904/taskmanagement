import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const TaskPieChart = ({ pending, completed }) => {
  const data = {
    labels: ["Pending", "Completed"],
    datasets: [
      {
        data: [pending, completed],
        backgroundColor: ["#7c3aed", "#22c55e"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="pie-wrapper">
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default TaskPieChart;
