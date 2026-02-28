import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const MiniChart = ({ data }) => {
  return (
    <div className="chart-card">
      <h3>Impact Overview</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7f5ec" />
          <XAxis dataKey="name" stroke="#46705a" />
          <YAxis stroke="#46705a" />
          <Tooltip />
          <Bar dataKey="value" fill="#33CC66" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MiniChart;
