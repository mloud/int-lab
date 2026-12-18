'use client';

import React from 'react';
import { CANVAS_COLORS, EDGE_COLORS, FLOWCHART_CONFIG, NODE_KINDS } from './flowchartConfig';
import { getAllPorts, getNodePolygonPoints, getNodeRect, getNodeSize } from './flowchartGeometry';
import type { FlowNode, PortSide } from './flowchartTypes';

interface FlowchartNodeSvgProps {
  node: FlowNode;
  isSelected: boolean;
  isHovered: boolean;
  isEditing: boolean;
  connectingFromId: string | null;
  connectingFromPort: PortSide | null;
  snapTargetSide: PortSide | null;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onPointerDown: (e: React.PointerEvent) => void;
  onDoubleClick: (e: React.MouseEvent) => void;
  onPortPointerDown: (e: React.PointerEvent, side: PortSide) => void;
}

/**
 * Vykreslení jednoho SVG bloku diagramu (tvar, výběrový rámeček, popisek a 4 kotevní porty).
 */
export const FlowchartNodeSvg: React.FC<FlowchartNodeSvgProps> = ({
  node,
  isSelected,
  isHovered,
  isEditing,
  connectingFromId,
  connectingFromPort,
  snapTargetSide,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onDoubleClick,
  onPortPointerDown,
}) => {
  const cfg = NODE_KINDS[node.kind];
  const r = getNodeRect(node);
  const { width, height } = getNodeSize(node);
  const isConnecting = Boolean(connectingFromId);
  const showPorts = isSelected || isHovered || isConnecting;
  const ports = getAllPorts(node);
  const { portRadius, subroutineInset, fontSize } = FLOWCHART_CONFIG;

  return (
    <g
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onDoubleClick={onDoubleClick}
      className={isConnecting ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'}
    >
      {/* Výběrový rámeček */}
      {isSelected && (
        <rect
          x={r.left - 5}
          y={r.top - 5}
          width={width + 10}
          height={height + 10}
          rx={node.kind === 'terminal' ? (height + 10) / 2 : 10}
          fill="none"
          stroke={CANVAS_COLORS.selection}
          strokeWidth="2"
          strokeDasharray="4 3"
        />
      )}

      {/* Tvar značky */}
      {node.kind === 'terminal' && (
        <rect
          x={r.left}
          y={r.top}
          width={width}
          height={height}
          rx={height / 2}
          fill={cfg.fill}
          stroke={cfg.stroke}
          strokeWidth="2"
        />
      )}
      {node.kind === 'process' && (
        <rect
          x={r.left}
          y={r.top}
          width={width}
          height={height}
          rx="6"
          fill={cfg.fill}
          stroke={cfg.stroke}
          strokeWidth="2"
        />
      )}
      {node.kind === 'subroutine' && (
        <>
          <rect
            x={r.left}
            y={r.top}
            width={width}
            height={height}
            rx="6"
            fill={cfg.fill}
            stroke={cfg.stroke}
            strokeWidth="2"
          />
          <line
            x1={r.left + subroutineInset}
            y1={r.top}
            x2={r.left + subroutineInset}
            y2={r.bottom}
            stroke={cfg.stroke}
            strokeWidth="2"
          />
          <line
            x1={r.right - subroutineInset}
            y1={r.top}
            x2={r.right - subroutineInset}
            y2={r.bottom}
            stroke={cfg.stroke}
            strokeWidth="2"
          />
        </>
      )}
      {(node.kind === 'io' || node.kind === 'decision') && (
        <polygon
          points={getNodePolygonPoints(node)}
          fill={cfg.fill}
          stroke={cfg.stroke}
          strokeWidth="2"
        />
      )}

      {/* Text uvnitř bloku */}
      {!isEditing && (
        <text
          x={node.x}
          y={node.y + 4.5}
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight={cfg.fontWeight}
          fill={cfg.textColor}
          fontFamily={cfg.fontFamily}
          className="pointer-events-none"
        >
          {node.text}
        </text>
      )}

      {/* 4 kotevní tečky (porty) pro spojování šipkami */}
      {showPorts &&
        ports.map(({ side, point }) => {
          const isOrigin = connectingFromId === node.id && connectingFromPort === side;
          const isTargetSnap = snapTargetSide === side;
          const isDisabledOriginNode = connectingFromId === node.id && !isOrigin;
          if (isDisabledOriginNode) return null;

          return (
            <g
              key={side}
              onPointerDown={(e) => onPortPointerDown(e, side)}
              className="cursor-crosshair"
            >
              {/* Širší neviditelný terč pro snadné trefení touchpadem */}
              <circle cx={point.x} cy={point.y} r="13" fill="transparent" />
              <circle
                cx={point.x}
                cy={point.y}
                r={isTargetSnap || isOrigin ? portRadius + 2 : portRadius}
                fill={
                  isOrigin
                    ? CANVAS_COLORS.portActive
                    : isTargetSnap
                      ? EDGE_COLORS.ano
                      : '#ffffff'
                }
                stroke={
                  isOrigin
                    ? CANVAS_COLORS.portActive
                    : isTargetSnap
                      ? EDGE_COLORS.ano
                      : CANVAS_COLORS.port
                }
                strokeWidth="2.2"
              />
            </g>
          );
        })}
    </g>
  );
};
