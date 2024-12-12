import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#FF4D4F", "#FFC107", "#52C41A"]; // Red for Missing, Yellow for Incorrect, Green for Correct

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
          {chartData.map((entry, index) => (
            <div
              className="square-percentages"
              key={entry.name}
              style={{ borderColor: COLORS[index] }}
            >
              <span
                className="percentage-value"
                style={{ color: COLORS[index] }}
              >
                {Math.round((entry.value / totalDirectories) * 100) || 0}%
              </span>
              <span className="percentage-label">{entry.name}</span>
            </div>
          ))}
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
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
