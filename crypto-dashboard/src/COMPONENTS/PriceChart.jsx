import { LineChart, Line, XAxis, YAxis } from "recharts";

export default function PriceChart({ data }) {
  return (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="time" />
      <YAxis />
      <Line dataKey="price" />
    </LineChart>
  );
}