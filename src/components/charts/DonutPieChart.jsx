import {
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

const DEFAULT_COLORS = ["#1f77b4", "#d76d63", "#ffbf69"];
const DonutPieChart = ({
  title,
  data = [],
  colors = DEFAULT_COLORS,
  height = 230,
  innerRadius = 40,
  outerRadius = 70,
  showLegend = true,
}) => {
  // Safety check
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="bg-white p-8 dark:bg-gray-700">
        {title && <h3>{title}</h3>}
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 dark:bg-gray-700 dark:text-white">
      {title && <h3>{title}</h3>}
      <ResponsiveContainer height={height} width="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="40%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          {showLegend && <Legend verticalAlign="bottom" />}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonutPieChart;