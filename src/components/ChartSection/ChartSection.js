import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#FF4D4F", "#FFC107", "#52C41A"]; // Red for Missing, Yellow for Incorrect, Green for Correct
const RADIAN = Math.PI / 180;

// Custom label for percentages
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  index,
}) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const ChartSection = ({ chartData }) => {
  const totalDirectories = chartData.reduce(
    (sum, entry) => sum + entry.value,
    0
  );

  return (
    <div className="chart-section">
      <hr className="chart-divider" />
      <p>
        Quality of your location data online, out of {totalDirectories}{" "}
        directories we searched successfully:
      </p>
      <div className="chart-section-main-container">
        <div className="percentages-container">
          <div className="square-percentages">missing</div>
          <div className="square-percentages">incorrect</div>
          <div className="square-percentages">correct</div>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-arrow"></div>
        <div className="demo-container">
          <h4>
            Learn how accurate and complete data can double your visibility and
            conversions
          </h4>
          <a
            href="https://uberall.com/en-gb/company/request-a-demo"
            className="demo-button"
          >
            Request a demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
