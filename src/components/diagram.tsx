import { Cpu, FileImage, Globe, HardDrive, LockKeyhole, PauseCircle, Server, ShieldCheck, Trash2, User, UserX, type LucideIcon } from "lucide-react";
import { pick } from "@/lib/text";
import type { Diagram as DiagramData, DiagramIcon, Language } from "@/mock/types";

type MapData = Extract<DiagramData, { type: "map" }>;
type Node = MapData["nodes"][number];

const ICONS: Record<DiagramIcon, LucideIcon> = {
  user: User, stranger: UserX, internet: Globe, server: Server, image: HardDrive, cpu: Cpu,
  pause: PauseCircle, trash: Trash2, shield: ShieldCheck, file: FileImage, lock: LockKeyhole,
};
const W = 128;
const H = 84;
const HEAD = 8;

function Arrow({ x, y, dir, color }: { x: number; y: number; dir: 1 | -1; color: string }) {
  return <path d={`M${x} ${y}l${-HEAD * dir} ${-HEAD / 1.6}v${HEAD * 1.25}z`} fill={color} />;
}

/** A line from the side of one box to the side of another, always drawn left to right. */
function Edge({ edge, from, to }: { edge: MapData["edges"][number]; from: Node; to: Node }) {
  const x1 = from.x + W / 2 + 3;
  const x2 = to.x - W / 2 - 3;
  // A blocked line stops before it arrives.
  const end = edge.blocked ? x1 + (x2 - x1) * 0.82 : x2;
  const mid = (x1 + x2) / 2;
  const color = edge.blocked ? "var(--bad)" : "var(--brand)";
  const endY = edge.blocked ? to.y + (from.y - to.y) * 0.1 : to.y;
  const start = edge.bothWays ? x1 + HEAD : x1;
  return (
    <g>
      <path d={`M${start} ${from.y}C${mid} ${from.y} ${mid} ${endY} ${edge.blocked ? end : end - HEAD} ${endY}`}
        fill="none" stroke={color} strokeWidth={2} strokeDasharray={edge.blocked ? "5 5" : undefined} />
      {edge.bothWays && <Arrow x={x1} y={from.y} dir={-1} color={color} />}
      {edge.blocked ? (
        <g transform={`translate(${end} ${endY})`}>
          <circle r={10} fill="var(--bad)" />
          <path d="M-4 -4L4 4M4 -4L-4 4" stroke="var(--bg)" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      ) : (
        <Arrow x={x2} y={to.y} dir={1} color={color} />
      )}
      {edge.label && (
        <text x={mid} y={(from.y + endY) / 2 - 7} textAnchor="middle" fontSize={13} fontWeight={500} fill={color}
          stroke="var(--panel)" strokeWidth={6} paintOrder="stroke" strokeLinejoin="round">
          {edge.label}
        </text>
      )}
    </g>
  );
}

function MapDrawing({ data, language }: { data: MapData; language: Language }) {
  const find = (id: string) => data.nodes.find((n) => n.id === id)!;
  return (
    <svg viewBox={`0 0 680 ${data.height}`} role="img" aria-label={pick(data.caption, language)} className="block w-full min-w-[36rem]">
      {data.groups.map((g) => (
        <g key={g.label}>
          <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={10} fill="var(--tint)" fillOpacity={0.55} stroke="var(--brand)" strokeOpacity={0.55} strokeDasharray="6 4" />
          <text x={g.x + 12} y={g.y + 20} fontSize={13} fontWeight={600} fill="var(--brand)">{g.label}</text>
        </g>
      ))}
      {data.nodes.map((n) => {
        const Icon = ICONS[n.icon];
        const bad = n.icon === "stranger" || n.icon === "trash";
        return (
          <g key={n.id} transform={`translate(${n.x - W / 2} ${n.y - H / 2})`}>
            <rect width={W} height={H} rx={8} fill="var(--bg)" stroke="var(--line)" strokeWidth={1.5} />
            <Icon x={W / 2 - 12} y={9} width={24} height={24} color={bad ? "var(--bad)" : "var(--brand)"} strokeWidth={1.75} />
            <text x={W / 2} y={51} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--ink)">{n.label}</text>
            {n.note && <text x={W / 2} y={69} textAnchor="middle" fontSize={12} fill="var(--soft)">{pick(n.note, language)}</text>}
          </g>
        );
      })}
      {data.edges.map((e) => <Edge key={`${e.from}-${e.to}`} edge={e} from={find(e.from)} to={find(e.to)} />)}
    </svg>
  );
}

export function Diagram({ data, language }: { data: DiagramData; language: Language }) {
  return (
    <figure className="rounded-lg border bg-panel p-4 sm:p-5">
      {data.type === "map" ? (
        <div tabIndex={0} role="group" aria-label="Diagram" className="overflow-x-auto">
          <MapDrawing data={data} language={language} />
        </div>
      ) : (
        <dl className="space-y-5">
          {data.bars.map((bar) => (
            <div key={bar.label}>
              <div className="mb-1.5 flex justify-between gap-4 text-sm">
                <dt className="font-medium">{bar.label} <span className="font-normal text-soft">· {pick(bar.note, language)}</span></dt>
                <dd className="tabular-nums">{bar.value}%</dd>
              </div>
              <div className="h-5 rounded bg-line/60">
                <div className="h-full rounded bg-brand" style={{ width: `${bar.value}%` }} />
              </div>
            </div>
          ))}
        </dl>
      )}
      <figcaption className="mt-4 text-sm leading-6 text-soft">
        {pick(data.caption, language)}
        {data.type === "map" && <span className="sm:hidden"> Swipe to see it all.</span>}
      </figcaption>
    </figure>
  );
}
