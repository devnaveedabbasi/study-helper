import {
  Book, Box, CircleCheck, CircleUser, Clock, Code, Coins, Cpu, Database, File, Globe, Image as Picture, Leaf, Lightbulb, LockKeyhole, MapPin,
  MessageCircle, PauseCircle, Server, Settings, ShieldCheck, Trash2, UserX, Users, type LucideIcon,
} from "lucide-react";
import { pick } from "@/lib/text";
import { layoutDiagram, NODE, wrap, type Layout } from "@/shared/diagram-layout";
import type { Language } from "@/shared/inputs";
import type { Diagram as DiagramData } from "@/shared/lesson-schema";

const ICONS: Record<DiagramData["nodes"][number]["icon"], LucideIcon> = {
  user: CircleUser, stranger: UserX, internet: Globe, server: Server, database: Database, image: Picture, cpu: Cpu, pause: PauseCircle,
  trash: Trash2, shield: ShieldCheck, file: File, lock: LockKeyhole, book: Book, idea: Lightbulb, money: Coins, clock: Clock, code: Code,
  message: MessageCircle, people: Users, place: MapPin, nature: Leaf, gear: Settings, check: CircleCheck, box: Box,
};
const HEAD = 8;

function Arrow({ x, y, dir, color }: { x: number; y: number; dir: 1 | -1; color: string }) {
  return <path d={`M${x} ${y}l${-HEAD * dir} ${-HEAD / 1.6}v${HEAD * 1.25}z`} fill={color} />;
}

/** A line from the side of one box to the side of another, always drawn left to right. */
function Edge({ edge }: { edge: Layout["edges"][number] }) {
  const { from, to } = edge;
  const x1 = from.x + NODE.width + 3;
  const x2 = to.x - 3;
  const y1 = from.y + NODE.height / 2;
  const y2 = to.y + NODE.height / 2;
  // A blocked line stops before it arrives.
  const end = edge.blocked ? x1 + (x2 - x1) * 0.82 : x2;
  const endY = edge.blocked ? y2 + (y1 - y2) * 0.1 : y2;
  const mid = (x1 + x2) / 2;
  const color = edge.blocked ? "var(--bad)" : "var(--brand)";
  return (
    <g>
      <path d={`M${edge.bothWays ? x1 + HEAD : x1} ${y1}C${mid} ${y1} ${mid} ${endY} ${edge.blocked ? end : end - HEAD} ${endY}`}
        fill="none" stroke={color} strokeWidth={2} strokeDasharray={edge.blocked ? "5 5" : undefined} />
      {edge.bothWays && <Arrow x={x1} y={y1} dir={-1} color={color} />}
      {edge.blocked ? (
        <g transform={`translate(${end} ${endY})`}>
          <circle r={10} fill="var(--bad)" />
          <path d="M-4 -4L4 4M4 -4L-4 4" stroke="var(--bg)" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      ) : (
        <Arrow x={x2} y={y2} dir={1} color={color} />
      )}
      {edge.label && (
        <text x={mid} y={(y1 + endY) / 2 - 7} textAnchor="middle" fontSize={12} fontWeight={500} fill={color}
          stroke="var(--panel)" strokeWidth={6} paintOrder="stroke" strokeLinejoin="round">
          {wrap(edge.label, 12, 1)[0]}
        </text>
      )}
    </g>
  );
}

function Node({ node, language }: { node: Layout["nodes"][number]; language: Language }) {
  const Icon = ICONS[node.icon];
  const bad = node.icon === "stranger" || node.icon === "trash";
  const middle = NODE.width / 2;
  const note = wrap(pick(node.note, language), 22, 2);
  // Keeps the text in the middle when the note is short.
  const top = note.length > 1 ? 0 : 7;
  return (
    <g transform={`translate(${node.x} ${node.y})`}>
      <rect width={NODE.width} height={NODE.height} rx={8} fill="var(--bg)" stroke="var(--line)" strokeWidth={1.5} />
      <Icon x={middle - 11} y={9 + top} width={22} height={22} color={bad ? "var(--bad)" : "var(--brand)"} strokeWidth={1.75} aria-hidden />
      <text x={middle} y={49 + top} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--ink)">{wrap(node.label, 17, 1)[0]}</text>
      {note.map((line, i) => (
        <text key={i} x={middle} y={67 + top + i * 15} textAnchor="middle" fontSize={12} fill="var(--soft)">{line}</text>
      ))}
    </g>
  );
}

function MapDrawing({ data, language }: { data: DiagramData; language: Language }) {
  const { width, height, nodes, groups, edges } = layoutDiagram(data);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={pick(data.caption, language)} style={{ minWidth: width * 0.9, maxWidth: width * 1.15 }} className="mx-auto block w-full">
      {groups.map((g) => (
        <g key={`${g.x}-${g.label}`}>
          <rect x={g.x} y={g.y} width={g.width} height={g.height} rx={10} fill="var(--tint)" fillOpacity={0.55} stroke="var(--brand)" strokeOpacity={0.55} strokeDasharray="6 4" />
          <text x={g.x + 10} y={g.y + 19} fontSize={13} fontWeight={600} fill="var(--brand)">{wrap(g.label, 20, 1)[0]}</text>
        </g>
      ))}
      {nodes.map((n) => <Node key={n.id} node={n} language={language} />)}
      {edges.map((e, i) => <Edge key={i} edge={e} />)}
    </svg>
  );
}

function Bars({ bars, language }: { bars: DiagramData["bars"]; language: Language }) {
  const most = Math.max(...bars.map((b) => b.value), 1);
  const percent = bars.every((b) => b.unit === "%");
  return (
    <dl className="space-y-5">
      {bars.map((bar) => (
        <div key={bar.label}>
          <div className="mb-1.5 flex justify-between gap-4 text-sm">
            <dt className="font-medium">{bar.label} <span className="font-normal text-soft">· {pick(bar.note, language)}</span></dt>
            <dd className="shrink-0 tabular-nums">{bar.value.toLocaleString("en")}{bar.unit === "%" ? "%" : ` ${bar.unit}`}</dd>
          </div>
          <div className="h-5 rounded bg-line/60">
            <div className="h-full rounded bg-brand" style={{ width: `${Math.min(100, (bar.value / (percent ? 100 : most)) * 100)}%` }} />
          </div>
        </div>
      ))}
    </dl>
  );
}

export function Diagram({ data, language }: { data: DiagramData; language: Language }) {
  const isMap = data.type === "map" && data.nodes.length > 0;
  return (
    <figure className="rounded-lg border bg-panel p-4 sm:p-5">
      {isMap ? (
        <div tabIndex={0} role="group" aria-label="Diagram" className="overflow-x-auto">
          <MapDrawing data={data} language={language} />
        </div>
      ) : (
        <Bars bars={data.bars} language={language} />
      )}
      <figcaption className="mt-4 text-sm leading-6 text-soft">
        {pick(data.caption, language)}
        {isMap && <span className="sm:hidden"> Swipe to see it all.</span>}
      </figcaption>
    </figure>
  );
}
