import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
  } from "recharts";
  
  const COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
  ];
  
  function ExpenseChart({ transactions }) {
  
    const data = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, transaction) => {
  
        const found = acc.find(
          (item) => item.name === transaction.category
        );
  
        if (found) {
          found.value += transaction.amount;
        } else {
          acc.push({
            name: transaction.category,
            value: transaction.amount,
          });
        }
  
        return acc;
  
      }, []);
  
    return (
      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <PieChart>
  
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
  
            {data.map((entry, index) => (
  
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
  
            ))}
  
          </Pie>
  
          <Tooltip />
  
        </PieChart>
      </ResponsiveContainer>
    );
  }
  
  export default ExpenseChart;