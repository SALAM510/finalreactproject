import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";
import "../styles/Project.css"

const COLORS = ["#4caf50", "#f44336"]; 

const Mypiechart = ({ data }) => {
  const pieData = [
    {
      name: "Income",
      value: data
        .filter((t) => t.type === "Income")
        .reduce((sum, t) => sum + Number(t.amount), 0),
    },
    {
      name: "Expense",
      value: data
        .filter((t) => t.type === "Expense")
        .reduce((sum, t) => sum + Number(t.amount), 0),
    },
  ];

  const hasData = pieData.some((d) => d.value > 0);

  return (
    <>
      <p style={{textAlign: "center", marginTop: "30px",  fontSize: "20px"}}>Proportion of transactions by category</p>
      <div
        style={{
          height: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => `₦${value}`}
                itemStyle={{ fontWeight: "600" }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p style={{ textAlign: "center", fontWeight: "600" }}>
            Input transactions to display
          </p>
        )}
      </div>
    </>
  );
};

export default Mypiechart;
