'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CANVAS_COLORS, EDGE_COLORS, FLOWCHART_CONFIG, NODE_KINDS } from './flowchartConfig';
import {
  computeEdgePoints,
  getAllPorts,
  getEdgeLabelPosition,
  getNodeSize,
  getPortPosition,
  pointsToSvgAttr,
} from './flowchartGeometry';
import { FlowchartNodeSvg } from './FlowchartNodeSvg';
import type { FlowEdge, FlowNode, FlowSelection, NodeKind, Point, PortSide } from './flowchartTypes';

export interface ConnectingState {
  fromId: string;
  fromPort: PortSide;
  cursor: Point;
  dragged: boolean;
}

interface FlowchartCanvasProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
  zoom: number;
  selection: FlowSelection;
  connecting: ConnectingState | null;
  onConnectingChange: React.Dispatch<React.SetStateAction<ConnectingState | null>>;
  onSelect: (selection: FlowSelection) => void;
  onAddNodeAt: (kind: NodeKind, x: number, y: number) => void;
  onBeginDrag: () => void;
  onMoveNode: (id: string, x: number, y: number) => void;
  onEndDrag: () => void;
  onUpdateNodeText: (id: string, text: string) => void;
  onAddEdge: (from: string, fromPort: PortSide, to: string, toPort: PortSide) => void;
  onCycleEdgeLabel: (id: string) => void;
}

export const FlowchartCanvas: React.FC<FlowchartCanvasProps> = ({
  nodes,
  edges,
  zoom,
  selection,
  connecting,
  onConnectingChange,
  onSelect,
  onAddNodeAt,
  onBeginDrag,
  onMoveNode,
  onEndDrag,
  onUpdateNodeText,
  onAddEdge,
  onCycleEdgeLabel,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [dragging, setDragging] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const [editing, setEditing] = useState<{ id: string; text: string } | null>(null);
  const connectOriginRef = useRef<Point | null>(null);

  const nodesById = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  // Zrušit inline editaci při přepnutí listu nebo smazání uzlu
  useEffect(() => {
    if (editing && !nodesById.has(editing.id)) {
      setEditing(null);
    }
  }, [editing, nodesById]);

  const toCanvasPoint = (clientX: number, clientY: number): Point => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: (clientX - rect.left) / zoom,
      y: (clientY - rect.top) / zoom,
    };
  };

  /** Najde nejbližší kotevní bod na jiném bloku v toleranci zásahu. */
  const findSnapTargetPort = (pt: Point, excludeNodeId: string): { nodeId: string; side: PortSide; point: Point } | null => {
    let best: { nodeId: string; side: PortSide; point: Point; dist: number } | null = null;
    const maxDist = FLOWCHART_CONFIG.portHitRadius + 4;
    for (const node of nodes) {
      if (node.id === excludeNodeId) continue;
      for (const { side, point } of getAllPorts(node)) {
        const dist = Math.hypot(point.x - pt.x, point.y - pt.y);
        if (dist <= maxDist && (!best || dist < best.dist)) {
          best = { nodeId: node.id, side, point, dist };
        }
      }
    }
    return best ? { nodeId: best.nodeId, side: best.side, point: best.point } : null;
  };

  const snapTarget = useMemo(() => {
    if (!connecting) return null;
    return findSnapTargetPort(connecting.cursor, connecting.fromId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connecting, nodes]);

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const pt = toCanvasPoint(e.clientX, e.clientY);

    if (dragging) {
      onMoveNode(dragging.id, pt.x - dragging.offsetX, pt.y - dragging.offsetY);
      return;
    }

    if (connecting) {
      const origin = connectOriginRef.current;
      const movedFar = origin ? Math.hypot(pt.x - origin.x, pt.y - origin.y) > 10 : false;
      onConnectingChange((prev) =>
        prev ? { ...prev, cursor: pt, dragged: prev.dragged || movedFar } : null
      );
    }
  };

  const handleSvgPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragging) {
      try {
        svgRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      onEndDrag();
      setDragging(null);
      return;
    }

    if (connecting && connecting.dragged) {
      const pt = toCanvasPoint(e.clientX, e.clientY);
      const target = findSnapTargetPort(pt, connecting.fromId);
      if (target) {
        onAddEdge(connecting.fromId, connecting.fromPort, target.nodeId, target.side);
      }
      onConnectingChange(null);
      connectOriginRef.current = null;
    }
  };

  const handleBackgroundPointerDown = () => {
    if (editing) {
      onUpdateNodeText(editing.id, editing.text);
      setEditing(null);
    }
    if (connecting) {
      onConnectingChange(null);
      connectOriginRef.current = null;
      return;
    }
    onSelect(null);
  };

  const handleNodePointerDown = (e: React.PointerEvent, node: FlowNode) => {
    e.stopPropagation();
    const pt = toCanvasPoint(e.clientX, e.clientY);

    if (editing && editing.id !== node.id) {
      onUpdateNodeText(editing.id, editing.text);
      setEditing(null);
    }

    // Pokud právě spojujeme a student klikne rovnou na tělo cílového bloku, připojíme k nejbližšímu portu
    if (connecting) {
      if (connecting.fromId !== node.id) {
        const ports = getAllPorts(node);
        let nearest = ports[0];
        let bestDist = Infinity;
        for (const p of ports) {
          const d = Math.hypot(p.point.x - pt.x, p.point.y - pt.y);
          if (d < bestDist) {
            bestDist = d;
            nearest = p;
          }
        }
        onAddEdge(connecting.fromId, connecting.fromPort, node.id, nearest.side);
      }
      onConnectingChange(null);
      connectOriginRef.current = null;
      return;
    }

    onSelect({ type: 'node', id: node.id });
    onBeginDrag();
    setDragging({ id: node.id, offsetX: pt.x - node.x, offsetY: pt.y - node.y });
    try {
      svgRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePortPointerDown = (e: React.PointerEvent, node: FlowNode, side: PortSide) => {
    e.stopPropagation();
    const portPos = getPortPosition(node, side);

    if (connecting) {
      if (connecting.fromId !== node.id) {
        onAddEdge(connecting.fromId, connecting.fromPort, node.id, side);
      }
      onConnectingChange(null);
      connectOriginRef.current = null;
      return;
    }

    connectOriginRef.current = portPos;
    onConnectingChange({
      fromId: node.id,
      fromPort: side,
      cursor: portPos,
      dragged: false,
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const kind = e.dataTransfer.getData('application/x-flowchart-kind') as NodeKind;
    if (!kind || !NODE_KINDS[kind]) return;
    const pt = toCanvasPoint(e.clientX, e.clientY);
    onAddNodeAt(kind, pt.x, pt.y);
  };

  const commitInlineEdit = () => {
    if (!editing) return;
    onUpdateNodeText(editing.id, editing.text);
    setEditing(null);
  };

  const { canvasWidth, canvasHeight, grid } = FLOWCHART_CONFIG;
  const editingNode = editing ? nodesById.get(editing.id) : undefined;

  // Náhledová linka při vytváření šipky
  const previewStart = useMemo(() => {
    if (!connecting) return null;
    const fromNode = nodesById.get(connecting.fromId);
    if (!fromNode) return null;
    return getPortPosition(fromNode, connecting.fromPort);
  }, [connecting, nodesById]);

  return (
    <div
      className="relative flex-1 overflow-auto bg-slate-100/70"
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
      }}
      onDrop={handleDrop}
    >
      <div
        className="relative"
        style={{ width: canvasWidth * zoom, height: canvasHeight * zoom }}
      >
        <svg
          ref={svgRef}
          width={canvasWidth * zoom}
          height={canvasHeight * zoom}
          viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
          onPointerMove={handleSvgPointerMove}
          onPointerUp={handleSvgPointerUp}
          onPointerDown={handleBackgroundPointerDown}
          className="block select-none touch-none"
          style={{ backgroundColor: CANVAS_COLORS.background }}
        >
          <defs>
            <pattern id="fc-dot-grid" width={grid} height={grid} patternUnits="userSpaceOnUse">
              <circle cx={grid / 2} cy={grid / 2} r="1.15" fill={CANVAS_COLORS.gridDot} />
            </pattern>
            <marker
              id="fc-arrow-default"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={EDGE_COLORS.line} />
            </marker>
            <marker
              id="fc-arrow-selected"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={EDGE_COLORS.selected} />
            </marker>
            <marker
              id="fc-arrow-preview"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={EDGE_COLORS.preview} />
            </marker>
          </defs>

          {/* Tečkovaná mřížka */}
          <rect x="0" y="0" width={canvasWidth} height={canvasHeight} fill="url(#fc-dot-grid)" />

          {/* === SPOJNICE (ŠIPKY) === */}
          <g>
            {edges.map((edge) => {
              const fromNode = nodesById.get(edge.from);
              const toNode = nodesById.get(edge.to);
              if (!fromNode || !toNode) return null;
              const pts = computeEdgePoints(fromNode, edge.fromPort, toNode, edge.toPort, nodes);
              const pointsAttr = pointsToSvgAttr(pts);
              const isSelected = selection?.type === 'edge' && selection.id === edge.id;
              const labelPos = edge.label ? getEdgeLabelPosition(pts, edge.fromPort) : null;

              return (
                <g
                  key={edge.id}
                  className="cursor-pointer"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    if (connecting) {
                      onConnectingChange(null);
                      connectOriginRef.current = null;
                      return;
                    }
                    onSelect({ type: 'edge', id: edge.id });
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    onCycleEdgeLabel(edge.id);
                  }}
                >
                  {/* Neviditelná široká zóna pro snadné kliknutí na šipku */}
                  <polyline points={pointsAttr} fill="none" stroke="transparent" strokeWidth="16" />
                  <polyline
                    points={pointsAttr}
                    fill="none"
                    stroke={isSelected ? EDGE_COLORS.selected : EDGE_COLORS.line}
                    strokeWidth={isSelected ? 2.8 : 2}
                    strokeLinejoin="round"
                    markerEnd={isSelected ? 'url(#fc-arrow-selected)' : 'url(#fc-arrow-default)'}
                  />
                  {labelPos && edge.label && (
                    <g>
                      <rect
                        x={labelPos.x - 16}
                        y={labelPos.y - 11}
                        width="32"
                        height="15"
                        rx="4"
                        fill="#ffffff"
                        fillOpacity="0.92"
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="800"
                        fill={edge.label === 'ANO' ? EDGE_COLORS.ano : EDGE_COLORS.ne}
                        fontFamily="system-ui, sans-serif"
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* === NÁHLED PRÁVĚ TAŽENÉ ŠIPKY === */}
          {connecting && previewStart && (
            <line
              x1={previewStart.x}
              y1={previewStart.y}
              x2={snapTarget ? snapTarget.point.x : connecting.cursor.x}
              y2={snapTarget ? snapTarget.point.y : connecting.cursor.y}
              stroke={EDGE_COLORS.preview}
              strokeWidth="2.2"
              strokeDasharray="6 4"
              markerEnd="url(#fc-arrow-preview)"
              className="pointer-events-none"
            />
          )}

          {/* === BLOKY DIAGRAMU === */}
          <g>
            {nodes.map((node) => (
              <FlowchartNodeSvg
                key={node.id}
                node={node}
                isSelected={selection?.type === 'node' && selection.id === node.id}
                isHovered={hoveredNodeId === node.id}
                isEditing={editing?.id === node.id}
                connectingFromId={connecting?.fromId ?? null}
                connectingFromPort={connecting?.fromPort ?? null}
                snapTargetSide={snapTarget?.nodeId === node.id ? snapTarget.side : null}
                onPointerEnter={() => setHoveredNodeId(node.id)}
                onPointerLeave={() => setHoveredNodeId((prev) => (prev === node.id ? null : prev))}
                onPointerDown={(e) => handleNodePointerDown(e, node)}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setEditing({ id: node.id, text: node.text });
                }}
                onPortPointerDown={(e, side) => handlePortPointerDown(e, node, side)}
              />
            ))}
          </g>
        </svg>

        {/* Inline textové pole při dvojkliku na blok */}
        {editing && editingNode && (
          <input
            type="text"
            autoFocus
            value={editing.text}
            onChange={(e) => setEditing({ id: editing.id, text: e.target.value })}
            onBlur={commitInlineEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitInlineEdit();
              if (e.key === 'Escape') setEditing(null);
            }}
            style={{
              left: editingNode.x * zoom,
              top: editingNode.y * zoom,
              width: Math.max(120, getNodeSize(editingNode).width * zoom),
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 text-center text-xs font-mono font-bold bg-white text-slate-900 border-2 border-indigo-500 rounded-lg shadow-lg outline-none z-20"
          />
        )}
      </div>
    </div>
  );
};
