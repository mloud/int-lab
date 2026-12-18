import { EDGE_COLORS, FLOWCHART_CONFIG, NODE_KINDS } from './flowchartConfig';
import {
  computeEdgePoints,
  computeSheetBounds,
  getEdgeLabelPosition,
  getNodePolygonPoints,
  getNodeRect,
  getNodeSize,
  pointsToSvgAttr,
} from './flowchartGeometry';
import type { FlowNode, FlowProject, FlowSheet, NodeKind, PortSide } from './flowchartTypes';

export type ExportScope = 'active' | 'all';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderNodeSvg(node: FlowNode): string {
  const cfg = NODE_KINDS[node.kind];
  const r = getNodeRect(node);
  const { width, height } = getNodeSize(node);
  let shape = '';

  if (node.kind === 'terminal') {
    shape = `<rect x="${r.left}" y="${r.top}" width="${width}" height="${height}" rx="${height / 2}" fill="${cfg.fill}" stroke="${cfg.stroke}" stroke-width="2" />`;
  } else if (node.kind === 'process') {
    shape = `<rect x="${r.left}" y="${r.top}" width="${width}" height="${height}" rx="6" fill="${cfg.fill}" stroke="${cfg.stroke}" stroke-width="2" />`;
  } else if (node.kind === 'subroutine') {
    const inset = FLOWCHART_CONFIG.subroutineInset;
    shape = [
      `<rect x="${r.left}" y="${r.top}" width="${width}" height="${height}" rx="6" fill="${cfg.fill}" stroke="${cfg.stroke}" stroke-width="2" />`,
      `<line x1="${r.left + inset}" y1="${r.top}" x2="${r.left + inset}" y2="${r.bottom}" stroke="${cfg.stroke}" stroke-width="2" />`,
      `<line x1="${r.right - inset}" y1="${r.top}" x2="${r.right - inset}" y2="${r.bottom}" stroke="${cfg.stroke}" stroke-width="2" />`,
    ].join('');
  } else {
    shape = `<polygon points="${getNodePolygonPoints(node)}" fill="${cfg.fill}" stroke="${cfg.stroke}" stroke-width="2" />`;
  }

  const font = cfg.fontFamily === 'monospace'
    ? 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
    : 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';

  const label = `<text x="${node.x}" y="${node.y + 4.5}" text-anchor="middle" font-size="${FLOWCHART_CONFIG.fontSize}" font-weight="${cfg.fontWeight}" fill="${cfg.textColor}" font-family="${font}">${escapeXml(node.text)}</text>`;

  return `<g>${shape}${label}</g>`;
}

function renderSheetSvg(sheet: FlowSheet, markerId: string): { svg: string; width: number; height: number } {
  const bounds = computeSheetBounds(sheet.nodes, sheet.edges);
  const pad = 20;
  const width = Math.max(200, Math.ceil(bounds.right - bounds.left + pad * 2));
  const height = Math.max(160, Math.ceil(bounds.bottom - bounds.top + pad * 2));
  const tx = Math.round(pad - bounds.left);
  const ty = Math.round(pad - bounds.top);

  const byId = new Map(sheet.nodes.map((n) => [n.id, n]));

  const edgesSvg = sheet.edges
    .map((edge) => {
      const fromNode = byId.get(edge.from);
      const toNode = byId.get(edge.to);
      if (!fromNode || !toNode) return '';
      const pts = computeEdgePoints(fromNode, edge.fromPort, toNode, edge.toPort, sheet.nodes);
      const line = `<polyline points="${pointsToSvgAttr(pts)}" fill="none" stroke="${EDGE_COLORS.line}" stroke-width="2" stroke-linejoin="round" marker-end="url(#${markerId})" />`;
      if (!edge.label) return line;
      const lp = getEdgeLabelPosition(pts, edge.fromPort);
      const color = edge.label === 'ANO' ? EDGE_COLORS.ano : EDGE_COLORS.ne;
      const text = `<text x="${lp.x}" y="${lp.y}" text-anchor="middle" font-size="11" font-weight="800" fill="${color}" font-family="system-ui, sans-serif">${edge.label}</text>`;
      return `${line}${text}`;
    })
    .join('');

  const nodesSvg = sheet.nodes.map(renderNodeSvg).join('');

  return {
    svg: `<g transform="translate(${tx}, ${ty})">${edgesSvg}${nodesSvg}</g>`,
    width,
    height,
  };
}

/** Vygeneruje samostatný validní SVG dokument (1 aktivní list, nebo celý projekt vedle sebe). */
export function buildFlowchartSvg(project: FlowProject, scope: ExportScope = 'all'): {
  svg: string;
  width: number;
  height: number;
} {
  const sheets =
    scope === 'active'
      ? project.sheets.filter((s) => s.id === project.activeSheetId)
      : project.sheets;
  const list = sheets.length > 0 ? sheets : project.sheets.slice(0, 1);
  const markerId = 'fc-export-arrow';
  const showHeaders = list.length > 1;
  const headerHeight = showHeaders ? 34 : 0;
  const pad = FLOWCHART_CONFIG.exportPadding;
  const gap = FLOWCHART_CONFIG.exportSheetGap;

  const rendered = list.map((sheet) => ({
    sheet,
    ...renderSheetSvg(sheet, markerId),
  }));

  const totalWidth =
    pad * 2 +
    rendered.reduce((sum, item) => sum + item.width, 0) +
    gap * Math.max(0, rendered.length - 1);
  const maxHeight = Math.max(...rendered.map((item) => item.height), 160);
  const totalHeight = pad * 2 + headerHeight + maxHeight;

  let cursorX = pad;
  const groups = rendered
    .map((item) => {
      const gx = cursorX;
      cursorX += item.width + gap;
      const headerSvg = showHeaders
        ? `<g transform="translate(${gx}, ${pad})"><rect x="0" y="0" width="${item.width}" height="26" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1" /><text x="${item.width / 2}" y="17" text-anchor="middle" font-size="12" font-weight="800" fill="#334155" font-family="system-ui, sans-serif">${escapeXml(item.sheet.name)}</text></g>`
        : '';
      const bodySvg = `<g transform="translate(${gx}, ${pad + headerHeight})">${item.svg}</g>`;
      return `${headerSvg}${bodySvg}`;
    })
    .join('');

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${totalHeight}" viewBox="0 0 ${totalWidth} ${totalHeight}">`,
    `<defs><marker id="${markerId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${EDGE_COLORS.line}" /></marker></defs>`,
    `<rect x="0" y="0" width="${totalWidth}" height="${totalHeight}" fill="#ffffff" />`,
    groups,
    `</svg>`,
  ].join('');

  return { svg, width: totalWidth, height: totalHeight };
}

function safeFileName(title: string): string {
  const slug = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return slug || 'vyvojovy_diagram';
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadFlowchartSvg(project: FlowProject, scope: ExportScope = 'all'): void {
  const { svg } = buildFlowchartSvg(project, scope);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, `${safeFileName(project.title)}.svg`);
}

export function downloadFlowchartPng(project: FlowProject, scope: ExportScope = 'all'): Promise<void> {
  const { svg, width, height } = buildFlowchartSvg(project, scope);
  const scale = 2;
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Nelze inicializovat plátno pro export PNG.');
        ctx.scale(scale, scale);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((pngBlob) => {
          URL.revokeObjectURL(url);
          if (!pngBlob) {
            reject(new Error('Export do PNG se nezdařil.'));
            return;
          }
          triggerDownload(pngBlob, `${safeFileName(project.title)}.png`);
          resolve();
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Chyba při vykreslování SVG do obrázku.'));
    };

    img.src = url;
  });
}

export function downloadFlowchartJson(project: FlowProject): void {
  const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json;charset=utf-8' });
  triggerDownload(blob, `${safeFileName(project.title)}.json`);
}

const VALID_KINDS = new Set<NodeKind>(['terminal', 'process', 'io', 'decision', 'subroutine']);
const VALID_PORTS = new Set<PortSide>(['top', 'right', 'bottom', 'left']);

/** Bezpečně zvaliduje JSON nahraný uživatelem. */
export function parseFlowchartJson(raw: string): FlowProject | null {
  try {
    const data = JSON.parse(raw) as Partial<FlowProject>;
    if (!data || !Array.isArray(data.sheets) || data.sheets.length === 0) return null;

    const sheets: FlowSheet[] = [];
    for (const s of data.sheets) {
      if (!s || typeof s.id !== 'string' || typeof s.name !== 'string') return null;
      if (!Array.isArray(s.nodes) || !Array.isArray(s.edges)) return null;

      const nodes: FlowNode[] = s.nodes
        .filter(
          (n) =>
            n &&
            typeof n.id === 'string' &&
            VALID_KINDS.has(n.kind) &&
            typeof n.x === 'number' &&
            typeof n.y === 'number' &&
            typeof n.text === 'string'
        )
        .map((n) => ({ id: n.id, kind: n.kind, x: n.x, y: n.y, text: n.text }));

      const nodeIds = new Set(nodes.map((n) => n.id));
      const edges = s.edges
        .filter(
          (e) =>
            e &&
            typeof e.id === 'string' &&
            nodeIds.has(e.from) &&
            nodeIds.has(e.to) &&
            VALID_PORTS.has(e.fromPort) &&
            VALID_PORTS.has(e.toPort)
        )
        .map((e) => ({
          id: e.id,
          from: e.from,
          fromPort: e.fromPort,
          to: e.to,
          toPort: e.toPort,
          label: e.label === 'ANO' || e.label === 'NE' ? e.label : ('' as const),
        }));

      sheets.push({
        id: s.id,
        name: s.name,
        isMain: Boolean(s.isMain),
        nodes,
        edges,
      });
    }

    if (!sheets.some((s) => s.isMain)) {
      sheets[0].isMain = true;
    }

    const activeSheetId =
      typeof data.activeSheetId === 'string' && sheets.some((s) => s.id === data.activeSheetId)
        ? data.activeSheetId
        : sheets[0].id;

    return {
      version: 1,
      title: typeof data.title === 'string' && data.title.trim() ? data.title : 'Načtený diagram',
      sheets,
      activeSheetId,
    };
  } catch {
    return null;
  }
}
