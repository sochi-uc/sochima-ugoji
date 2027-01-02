import type { ToolGroup } from "@/data/site";
import { Glyph } from "./Icons";

export type Chip = { name: string; group: ToolGroup; path?: string };
const groups: ToolGroup[] = ["Backend", "Frontend", "Data and AI", "Tools"];

/** Every tool at once, by area. Nothing moves, so it can be read at a glance. */
export function ToolRows({ chips }: { chips: Chip[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {groups.map((group) => (
        <div key={group} className="grid gap-x-6 gap-y-3 py-6 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
          <dt className="font-bold sm:pt-2.5">{group}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2.5">
              {chips
                .filter((chip) => chip.group === group)
                .map((chip) => (
                  <li key={chip.name} className="flex h-11 items-center gap-2.5 whitespace-nowrap rounded-xl border border-line bg-panel px-4 text-[0.95rem] font-medium">
                    {chip.path && <span className="text-soft"><Glyph path={chip.path} /></span>}
                    {chip.name}
                  </li>
                ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
