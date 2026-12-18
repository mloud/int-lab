import { FLOWCHART_CONFIG, NODE_KINDS } from './flowchartConfig';
import type { EdgeLabel, FlowEdge, FlowNode, Point, PortSide, Rect } from './flowchartTypes';

const { grid, charWidth, edgeStub, edgeClearance, ioSkew } = FLOWCHART_CONFIG;

/** Přichytí souřadnici k nejbližšímu bodu mřížky. */
export function snapToGrid(value: number): number {
  return Math.round(value / grid) * grid;
}

/** Dynamické rozměry bloku podle jeho typu a délky popisku. */
export function getNodeSize(node: Pick<FlowNode, 'kind' | 'text'>): { width: number; height: number } {
  const cfg = NODE_KINDS[node.kind];
  const textLen = Math.max(node.text.trim().length, 1);
  const rawWidth = textLen * charWidth + cfg.padX * 2;
  const clamped = Math.min(360, Math.max(cfg.minWidth, rawWidth));
  const width = Math.ceil(clamped / 10) * 10;
  return { width, height: cfg.height };
}

/** Ohraničující obdélník bloku v souřadnicích plátna. */
export function getNodeRect(node: FlowNode): Rect {
  const { width, height } = getNodeSize(node);
  return {
    left: node.x - width / 2,
    top: node.y - height / 2,
    right: node.x + width / 2,
    bottom: node.y + height / 2,
  };
}

/** Souřadnice kotevního bodu (portu) na vybrané straně bloku. */
export function getPortPosition(node: FlowNode, side: PortSide): Point {
  const r = getNodeRect(node);
  switch (side) {
    case 'top':
      return { x: node.x, y: r.top };
    case 'bottom':
      return { x: node.x, y: r.bottom };
    case 'left':
      return { x: r.left, y: node.y };
    case 'right':
      return { x: r.right, y: node.y };
  }
}

export const ALL_PORTS: PortSide[] = ['top', 'right', 'bottom', 'left'];

export function getAllPorts(node: FlowNode): { side: PortSide; point: Point }[] {
  return ALL_PORTS.map((side) => ({ side, point: getPortPosition(node, side) }));
}

/** Jednotkový směrový vektor vystupující z portu ven z bloku. */
function portDirection(side: PortSide): Point {
  switch (side) {
    case 'top':
      return { x: 0, y: -1 };
    case 'bottom':
      return { x: 0, y: 1 };
    case 'left':
      return { x: -1, y: 0 };
    case 'right':
      return { x: 1, y: 0 };
  }
}

/** Odstraní duplicitní a kolineární mezibody ze lomené čáry. */
function simplifyPoints(pts: Point[]): Point[] {
  const dedup: Point[] = [];
  for (const p of pts) {
    const prev = dedup[dedup.length - 1];
    if (!prev || Math.abs(prev.x - p.x) > 0.5 || Math.abs(prev.y - p.y) > 0.5) {
      dedup.push({ x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 });
    }
  }
  if (dedup.length <= 2) return dedup;

  const out: Point[] = [dedup[0]];
  for (let i = 1; i < dedup.length - 1; i++) {
    const a = out[out.length - 1];
    const b = dedup[i];
    const c = dedup[i + 1];
    const sameX = Math.abs(a.x - b.x) < 0.5 && Math.abs(b.x - c.x) < 0.5;
    const sameY = Math.abs(a.y - b.y) < 0.5 && Math.abs(b.y - c.y) < 0.5;
    if (!sameX && !sameY) {
      out.push(b);
    }
  }
  out.push(dedup[dedup.length - 1]);
  return out;
}

/**
 * Najde nejbližší volný svislý koridor vpravo (direction = +1) nebo vlevo (direction = -1)
 * od startX v svislém pásmu [yA, yB]. Obchází pouze bloky, které skutečně stojí v cestě —
 * ignoruje tedy vzdálené bloky (např. druhý diagram nakreslený vedle na stejném plátně).
 */
function findClearCorridorX(
  startX: number,
  direction: 1 | -1,
  yA: number,
  yB: number,
  allNodes: FlowNode[]
): number {
  const yMin = Math.min(yA, yB);
  const yMax = Math.max(yA, yB);
  const vPad = 6;
  const hPad = edgeClearance;
  const margin = edgeStub + edgeClearance;

  const rects = allNodes
    .map(getNodeRect)
    .filter((r) => r.bottom > yMin - vPad && r.top < yMax + vPad);

  let x = startX;
  for (let iter = 0; iter < 30; iter++) {
    const blocker = rects.find((r) => x >= r.left - hPad && x <= r.right + hPad);
    if (!blocker) return x;
    x = direction === 1 ? blocker.right + margin : blocker.left - margin;
  }
  return x;
}

/**
 * Spočítá čistou pravoúhlou (ortogonální) trasu šipky mezi dvěma porty.
 * Respektuje klasické vzory vývojových diagramů (tok dolů, návratová šipka cyklu vlevo, větev NE vpravo).
 */
export function computeEdgePoints(
  fromNode: FlowNode,
  fromPort: PortSide,
  toNode: FlowNode,
  toPort: PortSide,
  allNodes: FlowNode[]
): Point[] {
  const fromRect = getNodeRect(fromNode);
  const toRect = getNodeRect(toNode);
  const p1 = getPortPosition(fromNode, fromPort);
  const p2 = getPortPosition(toNode, toPort);
  const d1 = portDirection(fromPort);
  const d2 = portDirection(toPort);

  const s1: Point = { x: p1.x + d1.x * edgeStub, y: p1.y + d1.y * edgeStub };
  const s2: Point = { x: p2.x + d2.x * edgeStub, y: p2.y + d2.y * edgeStub };

  const yMin = Math.min(p1.y, p2.y, s1.y, s2.y);
  const yMax = Math.max(p1.y, p2.y, s1.y, s2.y);
  const margin = edgeStub + edgeClearance;

  // 1) Klasický tok shora dolů (bottom -> top)
  if (fromPort === 'bottom' && toPort === 'top') {
    if (p2.y >= p1.y + 8) {
      if (Math.abs(p1.x - p2.x) <= 2) {
        return simplifyPoints([p1, p2]);
      }
      const midY = Math.round((p1.y + p2.y) / 2);
      return simplifyPoints([p1, { x: p1.x, y: midY }, { x: p2.x, y: midY }, p2]);
    }
    // Návratová smyčka zdola nahoru (bottom -> top)
    const goRight = p2.x > p1.x + 80;
    const startX = goRight
      ? Math.max(fromRect.right, toRect.right) + margin
      : Math.min(fromRect.left, toRect.left) - margin;
    const corridorX = findClearCorridorX(startX, goRight ? 1 : -1, s1.y, s2.y, allNodes);
    return simplifyPoints([p1, s1, { x: corridorX, y: s1.y }, { x: corridorX, y: s2.y }, s2, p2]);
  }

  // 2) Návratová šipka zleva doleva (left -> left) nebo zdola doleva (bottom -> left)
  if (toPort === 'left' && (fromPort === 'left' || fromPort === 'bottom')) {
    const startX = Math.min(fromRect.left, toRect.left, s1.x, s2.x) - edgeClearance;
    const corridorX = findClearCorridorX(startX, -1, s1.y, p2.y, allNodes);
    return simplifyPoints([p1, s1, { x: corridorX, y: s1.y }, { x: corridorX, y: p2.y }, p2]);
  }

  // 3) Návratová šipka zprava doprava (right -> right) nebo zdola doprava (bottom -> right)
  if (toPort === 'right' && (fromPort === 'right' || fromPort === 'bottom')) {
    const startX = Math.max(fromRect.right, toRect.right, s1.x, s2.x) + edgeClearance;
    const corridorX = findClearCorridorX(startX, 1, s1.y, p2.y, allNodes);
    return simplifyPoints([p1, s1, { x: corridorX, y: s1.y }, { x: corridorX, y: p2.y }, p2]);
  }

  // 4) Větev zprava do horního portu (typicky větev NE z podmínky)
  if (fromPort === 'right' && toPort === 'top') {
    if (p2.x >= s1.x && p2.y >= p1.y + 6) {
      return simplifyPoints([p1, { x: p2.x, y: p1.y }, p2]);
    }
    const startX = Math.max(fromRect.right + margin, s1.x);
    const corridorX = findClearCorridorX(startX, 1, p1.y, s2.y, allNodes);
    return simplifyPoints([p1, { x: corridorX, y: p1.y }, { x: corridorX, y: s2.y }, { x: p2.x, y: s2.y }, p2]);
  }

  // 5) Větev zleva do horního portu (typicky levá větev větvení)
  if (fromPort === 'left' && toPort === 'top') {
    if (p2.x <= s1.x && p2.y >= p1.y + 6) {
      return simplifyPoints([p1, { x: p2.x, y: p1.y }, p2]);
    }
    const startX = Math.min(fromRect.left - margin, s1.x);
    const corridorX = findClearCorridorX(startX, -1, p1.y, s2.y, allNodes);
    return simplifyPoints([p1, { x: corridorX, y: p1.y }, { x: corridorX, y: s2.y }, { x: p2.x, y: s2.y }, p2]);
  }

  // 6) Vodorovný přímý spoj zprava doleva (right -> left)
  if (fromPort === 'right' && toPort === 'left') {
    if (p2.x >= p1.x + 8) {
      if (Math.abs(p1.y - p2.y) <= 2) return simplifyPoints([p1, p2]);
      const midX = Math.round((p1.x + p2.x) / 2);
      return simplifyPoints([p1, { x: midX, y: p1.y }, { x: midX, y: p2.y }, p2]);
    }
    const midY = p1.y <= p2.y ? yMin - 36 : yMax + 36;
    return simplifyPoints([p1, s1, { x: s1.x, y: midY }, { x: s2.x, y: midY }, s2, p2]);
  }

  // 7) Vodorovný přímý spoj zleva doprava (left -> right)
  if (fromPort === 'left' && toPort === 'right') {
    if (p2.x <= p1.x - 8) {
      if (Math.abs(p1.y - p2.y) <= 2) return simplifyPoints([p1, p2]);
      const midX = Math.round((p1.x + p2.x) / 2);
      return simplifyPoints([p1, { x: midX, y: p1.y }, { x: midX, y: p2.y }, p2]);
    }
    const midY = p1.y <= p2.y ? yMin - 36 : yMax + 36;
    return simplifyPoints([p1, s1, { x: s1.x, y: midY }, { x: s2.x, y: midY }, s2, p2]);
  }

  // 8) Obecný pravoúhlý fallback pro zbývající kombinace portů
  const isFromVert = fromPort === 'top' || fromPort === 'bottom';
  const isToVert = toPort === 'top' || toPort === 'bottom';
  if (isFromVert && !isToVert) {
    return simplifyPoints([p1, s1, { x: s2.x, y: s1.y }, s2, p2]);
  }
  if (!isFromVert && isToVert) {
    return simplifyPoints([p1, s1, { x: s1.x, y: s2.y }, s2, p2]);
  }
  const midY = Math.round((s1.y + s2.y) / 2);
  return simplifyPoints([p1, s1, { x: s1.x, y: midY }, { x: s2.x, y: midY }, s2, p2]);
}

/** Převede pole bodů do atributu `points` pro SVG `<polyline>`. */
export function pointsToSvgAttr(points: Point[]): string {
  return points.map((p) => `${p.x},${p.y}`).join(' ');
}

/** Výchozí návrh popisku při tažení šipky z podmínky (kosočtverce). */
export function suggestEdgeLabel(fromNode: FlowNode, fromPort: PortSide): EdgeLabel {
  if (fromNode.kind !== 'decision') return '';
  if (fromPort === 'bottom') return 'ANO';
  if (fromPort === 'right' || fromPort === 'left') return 'NE';
  return '';
}

/** Pozice popisku ANO / NE těsně u výstupu z bloku podmínky. */
export function getEdgeLabelPosition(points: Point[], fromPort: PortSide): Point {
  const start = points[0] ?? { x: 0, y: 0 };
  switch (fromPort) {
    case 'bottom':
      return { x: start.x + 22, y: start.y + 15 };
    case 'right':
      return { x: start.x + 22, y: start.y - 8 };
    case 'left':
      return { x: start.x - 22, y: start.y - 8 };
    case 'top':
      return { x: start.x + 22, y: start.y - 12 };
  }
}

/** Body polygonu pro kosodélník (Vstup/Výstup) a kosočtverec (Podmínka). */
export function getNodePolygonPoints(node: FlowNode): string {
  const r = getNodeRect(node);
  if (node.kind === 'io') {
    const s = ioSkew;
    return `${r.left + s},${r.top} ${r.right},${r.top} ${r.right - s},${r.bottom} ${r.left},${r.bottom}`;
  }
  if (node.kind === 'decision') {
    return `${node.x},${r.top} ${r.right},${node.y} ${node.x},${r.bottom} ${r.left},${node.y}`;
  }
  return '';
}

/** Ohraničující box celého listu (včetně všech tras šipek) pro čistý export. */
export function computeSheetBounds(nodes: FlowNode[], edges: FlowEdge[]): Rect {
  if (nodes.length === 0) {
    return { left: 200, top: 40, right: 480, bottom: 260 };
  }
  const byId = new Map(nodes.map((n) => [n.id, n]));
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;

  for (const n of nodes) {
    const r = getNodeRect(n);
    if (r.left < left) left = r.left;
    if (r.top < top) top = r.top;
    if (r.right > right) right = r.right;
    if (r.bottom > bottom) bottom = r.bottom;
  }

  for (const e of edges) {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    if (!a || !b) continue;
    const pts = computeEdgePoints(a, e.fromPort, b, e.toPort, nodes);
    for (const p of pts) {
      if (p.x - 24 < left) left = p.x - 24;
      if (p.y - 20 < top) top = p.y - 20;
      if (p.x + 24 > right) right = p.x + 24;
      if (p.y + 20 > bottom) bottom = p.y + 20;
    }
  }

  return { left, top, right, bottom };
}
