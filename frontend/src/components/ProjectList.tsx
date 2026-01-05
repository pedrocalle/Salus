import { useState } from "react";
import { ListItem } from "./ListItem";
import type { Project } from "../types/project";

const ITEMS_PER_PAGE = 5;

export function ProjectsList({ projects }: { projects: Project[] }) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentProjects = projects.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const emptyRows = ITEMS_PER_PAGE - currentProjects.length;

  return (
    <div
      className="
        p-6 rounded-2xl shadow-md
        bg-linear-to-r from-[#060B26] to-[#1A1F37]
        transition-all duration-300 ease-out
        hover:scale-[1.03]
        hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]
        z-10
        flex flex-col
      "
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">Projects</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 text-xs text-[#AAB8C2] pb-2">
        <span>COMPANIES</span>
        <span className="hidden md:block">MEMBERS</span>
        <span className="hidden md:block">BUDGET</span>
        <span>COMPLETION</span>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {currentProjects.map((project) => (
          <ListItem key={project.id} project={project} />
        ))}

        {Array.from({ length: emptyRows }).map((_, index) => (
          <div
            key={`empty-${index}`}
            className="h-[65.25px] border-t border-white/10 opacity-0"
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-white">
          <span className="text-[#AAB8C2]">
            Page {page} of {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="
                px-3 py-1 rounded-md
                bg-white/10 hover:bg-white/20
                disabled:opacity-40 disabled:cursor-not-allowed
              "
            >
              Prev
            </button>

            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="
                px-3 py-1 rounded-md
                bg-white/10 hover:bg-white/20
                disabled:opacity-40 disabled:cursor-not-allowed
              "
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
