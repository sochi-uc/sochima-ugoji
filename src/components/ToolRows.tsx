"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ToolGroup } from "@/data/site";
import { Glyph } from "./Icons";

export type Chip = { name: string; group: ToolGroup; path?: string };
const groups: ToolGroup[] = ["Backend", "Frontend", "Data and AI", "Tools"];

function Chips({ items, hidden, wrap }: { items: Chip[]; hidden?: boolean; wrap?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className={`flex gap-3 ${wrap ? "flex-wrap" : "pr-3"}`}>
      {items.map((chip) => (
        <li
          key={chip.name}
          className="flex h-11 items-center gap-2.5 whitespace-nowrap rounded-xl border border-line bg-panel px-4 text-[0.95rem] font-medium"
        >
          {chip.path && <span className="text-soft"><Glyph path={chip.path} /></span>}
          {chip.name}
        </li>
      ))}
    </ul>
  );
}

export function ToolRows({ chips }: { chips: Chip[] }) {
  const [filter, setFilter] = useState<ToolGroup | "All">("All");
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div className="flex min-h-[13rem] flex-col">
        {filter === "All" ? (
          <div className="rows flex flex-col gap-3 overflow-hidden" data-paused={paused}>
            {groups.map((group, index) => {
              const items = chips.filter((chip) => chip.group === group);
              return (
                <div key={group} className={index % 2 ? "row-back" : ""} style={{ "--time": `${44 + index * 5}s` } as React.CSSProperties}>
                  <div className="row-track">
                    <Chips items={items} />
                    <Chips items={items} hidden />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <Chips items={chips.filter((chip) => chip.group === filter)} wrap />
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter tools">
        {(["All", ...groups] as const).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`h-11 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors ${
              filter === name ? "border-ink bg-ink text-bg" : "border-line text-soft hover:border-soft hover:text-ink"
            }`}
          >
            {name}
          </button>
        ))}
        {filter === "All" && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play the moving rows" : "Pause the moving rows"}
            className="grid size-11 place-items-center rounded-full text-soft transition-colors hover:bg-panel hover:text-ink motion-reduce:hidden"
          >
            {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}
