import type { Diagram } from "./lesson-schema";

/** Turns nodes and edges into positions. The AI never decides where things go. */

export const NODE = { width: 148, height: 98 };
const GAP_X = 84;
const GAP_Y = 30;
const PAD = 16;
const GROUP = { x: 10, top: 28, bottom: 10 };

export type PlacedNode = Diagram["nodes"][number] & { x: number; y: number };
export type Layout = {
  width: number;
  height: number;
  nodes: PlacedNode[];
  groups: { label: string; x: number; y: number; width: number; height: number }[];
  edges: (Omit<Diagram["edges"][number], "from" | "to"> & { from: PlacedNode; to: PlacedNode })[];
};

export function layoutDiagram({ nodes, edges }: Pick<Diagram, "nodes" | "edges">): Layout {
  const found = nodes.filter((n, i) => nodes.findIndex((m) => m.id === n.id) === i);
  // A box around a single node says nothing.
  const shared = (n: Diagram["nodes"][number]) => found.filter((m) => m.group === n.group && m.column === n.column).length > 1;
  const unique = found.map((n) => (shared(n) ? n : { ...n, group: "" }));
  const used = [...new Set(unique.map((n) => n.column))].sort();
  // Members of a group stay next to each other.
  const columns = used.map((c) => {
    const inColumn = unique.filter((n) => n.column === c);
    const order = [...new Set(inColumn.map((n) => n.group || n.id))];
    return inColumn.sort((a, b) => order.indexOf(a.group || a.id) - order.indexOf(b.group || b.id));
  });

  const gapAfter = (column: typeof unique, i: number) => {
    const next = column[i + 1];
    if (!next) return 0;
    const splits = column[i].group !== next.group;
    return GAP_Y + (splits && next.group ? GROUP.top - GAP_Y / 2 : 0) + (splits && column[i].group ? GROUP.bottom : 0);
  };
  const heights = columns.map((c) => c.reduce((sum, _, i) => sum + NODE.height + gapAfter(c, i), 0));
  const hasGroups = unique.some((n) => n.group);
  const top = PAD + (hasGroups ? GROUP.top : 0);
  const inner = Math.max(0, ...heights);

  const placed = columns.flatMap((column, c) => {
    let y = top + (inner - heights[c]) / 2;
    return column.map((node, i): PlacedNode => {
      const place = { ...node, x: PAD + c * (NODE.width + GAP_X), y };
      y += NODE.height + gapAfter(column, i);
      return place;
    });
  });

  const find = (id: string) => placed.find((n) => n.id === id);
  const groups = columns.flatMap((column, c) =>
    [...new Set(column.map((n) => n.group).filter(Boolean))].map((label) => {
      const members = placed.filter((n) => n.group === label && n.column === used[c]);
      const y = members[0].y - GROUP.top;
      return { label, x: members[0].x - GROUP.x, y, width: NODE.width + GROUP.x * 2, height: members[members.length - 1].y + NODE.height + GROUP.bottom - y };
    }),
  );

  return {
    width: PAD * 2 + columns.length * NODE.width + Math.max(0, columns.length - 1) * GAP_X,
    height: top + inner + PAD + (hasGroups ? GROUP.bottom : 0),
    nodes: placed,
    groups,
    // Lines are only drawn from left to right.
    edges: edges.flatMap((edge) => {
      const from = find(edge.from);
      const to = find(edge.to);
      return from && to && from.x < to.x ? [{ ...edge, from, to }] : [];
    }),
  };
}

/** Splits text into lines that fit a box. The last line ends with … when there is more. */
export function wrap(text: string, max: number, lines: number): string[] {
  const result: string[] = [""];
  for (const word of text.trim().split(/\s+/)) {
    const line = result[result.length - 1];
    if (!line || line.length + word.length + 1 <= max) result[result.length - 1] = line ? `${line} ${word}` : word;
    else result.push(word);
  }
  const shown = result.slice(0, lines);
  if (result.length > lines) shown[lines - 1] += "…";
  return shown.map((l) => (l.length > max + 1 ? `${l.slice(0, max)}…` : l));
}
