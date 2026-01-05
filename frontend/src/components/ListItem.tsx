import React from "react";

interface ListItemProps {
  project: {
    name: string;
    icon: React.ReactNode;
    members: string[];
    budget?: string;
    completion: number;
  };
}

export function ListItem({ project }: ListItemProps) {
  return (
    <div
      className="
        grid grid-cols-2 md:grid-cols-4
        items-center
        py-2
        border-t border-white/10
        text-white
      "
    >
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 flex items-center justify-center">
          {project.icon}
        </div>
        <span className="font-medium">{project.name}</span>
      </div>

      <div className="hidden md:flex -space-x-2">
        {project.members.map((avatar, index) => (
          <img
            key={index}
            src={avatar}
            alt="member"
            className="w-6 h-6 rounded-full border border-[#060B26]"
          />
        ))}
      </div>

      <div className="hidden md:block text-sm text-[#AAB8C2]">
        {project.budget ?? "Not set"}
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold">{project.completion}%</span>
        <div className="w-full h-1 rounded-full bg-white/10">
          <div
            className="h-1 rounded-full bg-[#0075FF]"
            style={{ width: `${project.completion}%` }}
          />
        </div>
      </div>
    </div>
  );
}
