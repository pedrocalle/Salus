import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", sales: 400, profit: 200 },
  { month: "Feb", sales: 300, profit: 150 },
  { month: "Mar", sales: 200, profit: 100 },
  { month: "Apr", sales: 278, profit: 120 },
  { month: "May", sales: 189, profit: 90 },
  { month: "Jun", sales: 239, profit: 130 },
  { month: "Jul", sales: 349, profit: 170 },
  { month: "Aug", sales: 400, profit: 200 },
  { month: "Sep", sales: 300, profit: 150 },
  { month: "Oct", sales: 200, profit: 100 },
  { month: "Nov", sales: 278, profit: 120 },
  { month: "Dec", sales: 189, profit: 90 },
];

export default function Timeline() {
  return (
    <div
      className="p-6 w-full rounded-2xl  shadow-md bg-linear-to-r from-[#060B26] to-[#1A1F37]

        transition-all duration-300 ease-out
        hover:scale-[1.03]


        hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]"
    >
      {/* Título */}
      <div className="mb-4">
        <h3 className="font-semibold text-lg text-white">Safety</h3>
        <p className="text-sm text-[#AAB8C2]">more in 2021</p>
      </div>

      {/* Gráfico */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E2A5A" />
          <XAxis dataKey="month" stroke="#AAB8C2" />
          <YAxis stroke="#AAB8C2" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1F37",
              borderRadius: "8px",
              border: "none",
              color: "#fff",
            }}
          />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#0075FF"
            strokeWidth={3}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#00FF7F"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
