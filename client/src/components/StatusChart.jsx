import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS = {
  Applied: "#6366f1",
  Assessment: "#f59e0b",
  Interview: "#0ea5e9",
  Offer: "#10b981",
  Rejected: "#ef4444",
  Withdrawn: "#94a3b8",
};

export default function StatusChart({ applications }) {
  const data = Object.keys(COLORS)
    .map((status) => ({
      name: status,
      value: applications.filter(
        (application) => application.status === status
      ).length,
    }))
    .filter((item) => item.value > 0);

  return (
    <div className="chart-card">
      <div className="section-heading">
        <h3>Application Breakdown</h3>
        <p>Track your progress across hiring stages.</p>
      </div>

      {data.length === 0 ? (
        <div className="chart-empty">
          <p>Add applications to view your analytics.</p>
        </div>
      ) : (
        <>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={4}
                  stroke="none"
                >
                  {data.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[entry.name]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-legend">
            {data.map((item) => (
              <div className="legend-item" key={item.name}>
                <span
                  className="legend-dot"
                  style={{ background: COLORS[item.name] }}
                />
                <span>{item.name}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}