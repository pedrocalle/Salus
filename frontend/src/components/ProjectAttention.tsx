import { RadialBarChart, RadialBar, Cell } from "recharts";

interface ProjectAttentionProps {
  score: number;
}

export default function ProjectAttention({ score }: ProjectAttentionProps) {
  const data = [
    {
      name: "score",
      value: score * 10,
      fill: "#00FF7F",
    },
    {
      name: "rest",
      value: 100,
      fill: "transparent",
    },
  ];

  return (
    <div
      className="relative flex flex-col grow items-center p-6 rounded-2xl text-white shadow-md bg-linear-to-r from-[#060B26] to-[#1A1F37]

        transition-all duration-300 ease-out
        hover:scale-[1.03]


        hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]"
    >
      {/* Title */}
      <div className="w-full">
        <h3 className="font-semibold">Safety</h3>
        <p className="text-sm text-[#AAB8C2]">Total Score</p>
      </div>

      {/* Chart */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col gap-6 grow w-full px-2">
          <div className="rounded-lg w-full bg-[#111827] p-5 text-center shadow-lg gap-1">
            <h2 className="text-sm text-left">Project:</h2>
            <h2 className="font-bold text-3xl">Soverum</h2>
          </div>
          <div className="rounded-lg w-full flex flex-col bg-[#111827] p-5 text-center shadow-lg gap-1">
            <h2 className="text-sm text-left">Vulnerabilities:</h2>
            <h2 className="font-bold text-3xl">10989</h2>
          </div>
        </div>
        <div className="relative w-70 h-70">
          <RadialBarChart
            width={280}
            height={280}
            cx="50%"
            cy="50%"
            innerRadius="78%"
            outerRadius="100%"
            startAngle={360}
            endAngle={-30}
            data={data}
          >
            <RadialBar
              dataKey="value"
              cornerRadius={999}
              background={{ fill: "rgba(255,255,255,0.08)" }}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  opacity={index === 1 ? 0 : 1}
                />
              ))}
            </RadialBar>
          </RadialBarChart>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h2 className="font-bold text-3xl">{score}</h2>
            <span className="text-sm text-[#AAB8C2]">Project's Score</span>
          </div>
        </div>
      </div>
    </div>
  );
}
