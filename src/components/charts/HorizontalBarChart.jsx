import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const HorizontalBarChart = ({ height = 300, title, data = [] }) => {
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-700 p-4">
        {title && <label className="font-semibold">{title}</label>}
        <p className="text-gray-500 mt-4">No data available</p>
      </div>
    );
  }

  const nameKey = "name";
  const valueKey = "value";
  const maxValue = Math.max(...data.map((d) => Number(d[valueKey]) || 0), 1);
  const scaledData = data.map((d) => ({
    ...d,
    scaledValue: Math.round(((Number(d[valueKey]) || 0) / maxValue) * 100),
  }));

  return (
    <div className="bg-white dark:bg-gray-700 p-4  dark:text-white">
      {title && <label className="font-semibold">{title}</label>}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={scaledData} layout="vertical"
         margin={{ top: 15}}>
          <XAxis
            type="number"
            domain={[0, 100]}
            tickFormatter={(v) => `$${v}`}
          />
          <YAxis dataKey={nameKey} type="category" width={100}  />
          <Tooltip formatter={(v) => `$${v}`} />
          <Bar
            dataKey="scaledValue"
            fill="#7ec9da"
            background={{ fill: "#e6f4f7" }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HorizontalBarChart;