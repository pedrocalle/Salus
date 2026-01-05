import { RadialBarChart, RadialBar, Cell } from "recharts";
import { Angry, Frown, Meh, Smile, Laugh } from "lucide-react";

interface OverallProjectsProps {
  percentage: number;
}

export default function OverallProjects({ percentage }: OverallProjectsProps) {
    

  let color = "#FF0000"; 
  let Icon = Angry;

  if (percentage >= 20 && percentage < 40) {
    color = "#FFA500"; 
    Icon = Frown;
  } else if (percentage >= 40 && percentage < 60) {
    color = "#FFD700"; 
    Icon = Meh;
  } else if (percentage >= 60 && percentage < 80) {
    color = "#90EE90"; 
    Icon = Smile;
  } else if (percentage >= 80) {
    color = "#008000"; 
    Icon = Laugh;
  }

  const data = [
    {
      name: "value",
      percentage: percentage,
      fill: color,
    },
    {
      name: "max",
      percentage: 100,
      fill: "transparent",
    },
  ];
  return (
    <div className="relative flex flex-col items-center p-6 rounded-2xl bg-linear-to-r from-[#060B26] to-[#1A1F37] text-white shadow-md hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] hover:scale-105 transition-all duration-300 ease-out">
      {/* Title */}
      <div className="w-full mb-4">
        <h3 className="font-semibold">Satisfaction Rate</h3>
        <p className="text-sm text-[#AAB8C2]">From all projects</p>
      </div>

      {/* Radial Chart */}
      <div className="relative">
      <RadialBarChart
  width={220}
  height={140}
  cx="50%"
  cy="100%"
  innerRadius={80}
  outerRadius={100}
  barSize={12}
  startAngle={180}
  endAngle={0}
  data={data}
>
  <RadialBar
    dataKey="percentage"
    cornerRadius={10}
    background={{ fill: "#1E2A5A" }}
    isAnimationActive
  >
    {data.map((entry, index) => (
      <Cell
        key={`cell-${index}`}
        fill={entry.fill}
        opacity={entry.name === "max" ? 0 : 1}
      />
    ))}
  </RadialBar>
</RadialBarChart>

        <div
          className="
            absolute
            left-1/2
            bottom-0
            -translate-x-1/2
            w-12 h-12
            rounded-full
            flex items-center justify-center
            shadow-[0_0_25px_rgba(0,117,255,0.7)]
          "
          style={{ backgroundColor: color }}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Text below the chart */}
      <div className="w-full rounded-xl py-3 flex flex-col items-center">
        <div className="flex justify-between w-full px-6 text-xs text-[#AAB8C2]">
          <span>0%</span>
          <span>100%</span>
        </div>

        <h1 className="text-3xl font-bold mt-1">{percentage}%</h1>
        <p className="text-xs text-[#AAB8C2]">Based on likes</p>
      </div>
    </div>
  );
}
