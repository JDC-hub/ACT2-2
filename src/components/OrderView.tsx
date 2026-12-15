import React, { useMemo, useState } from 'react';
import { Check, Lock, MapPin, Swords } from 'lucide-react';
import { GameState } from '../types/game';
import {
  ALL_ORDER_NODES,
  CHAOS_HARBINGER_NODES,
  DARKNESS_GENERAL_NODES,
  OrderActTag,
  OrderNodeDef,
  OrderRevealStatus,
  getOrderNodeProgress,
} from '../data/orderData';
import { WORLD_CONTINENT_COUNT } from '../data/worldMapData';
import { BossPortrait } from './GameArt';

interface OrderViewProps {
  state: GameState;
  onHuntOrderNode: (node: OrderNodeDef) => void;
  onShowOnMap: (node: OrderNodeDef) => void;
}

interface NodeCoord {
  x: number; // 0..100 (%)
  y: number; // 0..100 (%)
  sizePx: number;
  shape: 'crown' | 'diamond' | 'octagon';
}

const NODE_COORDS: Record<string, NodeCoord> = {
  // 3 Chaos Gods — Apex Crown above the Web
  god_nyxor: { x: 74, y: 12, sizePx: 48, shape: 'crown' },
  god_aetherion: { x: 50, y: 9, sizePx: 50, shape: 'crown' },
  god_khaos_vorn: { x: 26, y: 12, sizePx: 48, shape: 'crown' },

  // Demon King — Spider-Web Heart
  demon_king_sovereign: { x: 50, y: 53, sizePx: 62, shape: 'octagon' },

  // Inner Silk Ring: 8 Darkness Generals (Act I SW, Act II SE, Act III NE, Beyond Outer)
  gen_pyra: { x: 29, y: 46, sizePx: 42, shape: 'diamond' }, // Act I
  gen_2: { x: 64, y: 69, sizePx: 42, shape: 'diamond' }, // Act II
  gen_3: { x: 69, y: 39, sizePx: 42, shape: 'diamond' }, // Act III
  gen_4: { x: 76, y: 53, sizePx: 42, shape: 'diamond' }, // Act III
  gen_5: { x: 35, y: 69, sizePx: 36, shape: 'diamond' }, // Beyond
  gen_6: { x: 50, y: 78, sizePx: 36, shape: 'diamond' }, // Beyond
  gen_7: { x: 38, y: 31, sizePx: 36, shape: 'diamond' }, // Beyond
  gen_8: { x: 58, y: 29, sizePx: 36, shape: 'diamond' }, // Beyond

  // Outer Web Ring: Harbingers
  // Act I (Left / West Web)
  harb_thalassa: { x: 11, y: 35, sizePx: 42, shape: 'octagon' },
  harb_malakor: { x: 14, y: 62, sizePx: 42, shape: 'octagon' },
  // Act II (South-East Web)
  harb_bramok: { x: 83, y: 77, sizePx: 42, shape: 'octagon' },
  // Act III (North-East Web, tethered to Nyxor)
  harb_zephyria: { x: 89, y: 27, sizePx: 42, shape: 'octagon' },
  harb_4: { x: 91, y: 46, sizePx: 38, shape: 'octagon' },
  harb_5: { x: 88, y: 62, sizePx: 38, shape: 'octagon' },
  // Outer Astralis Fringe (Beyond)
  harb_6: { x: 11, y: 81, sizePx: 32, shape: 'octagon' },
  harb_7: { x: 28, y: 88, sizePx: 32, shape: 'octagon' },
  harb_8: { x: 43, y: 91, sizePx: 32, shape: 'octagon' },
  harb_9: { x: 60, y: 90, sizePx: 32, shape: 'octagon' },
  harb_10: { x: 11, y: 18, sizePx: 32, shape: 'octagon' },
  harb_11: { x: 20, y: 27, sizePx: 32, shape: 'octagon' },
  harb_12: { x: 64, y: 18, sizePx: 32, shape: 'octagon' },
};

type EdgeTone = 'chaos' | 'darkness' | 'harbinger' | 'tether' | 'escape';

const WEB_EDGES: Array<{ from: string; to: string; tone: EdgeTone }> = [
  // Chaos Apex Weaving
  { from: 'god_khaos_vorn', to: 'god_aetherion', tone: 'chaos' },
  { from: 'god_aetherion', to: 'god_nyxor', tone: 'chaos' },
  { from: 'god_khaos_vorn', to: 'demon_king_sovereign', tone: 'chaos' },
  { from: 'god_aetherion', to: 'demon_king_sovereign', tone: 'chaos' },
  { from: 'god_nyxor', to: 'demon_king_sovereign', tone: 'chaos' },

  // Radial Darkness Spokes from Demon King
  { from: 'demon_king_sovereign', to: 'gen_pyra', tone: 'darkness' },
  { from: 'demon_king_sovereign', to: 'gen_2', tone: 'darkness' },
  { from: 'demon_king_sovereign', to: 'gen_3', tone: 'darkness' },
  { from: 'demon_king_sovereign', to: 'gen_4', tone: 'darkness' },
  { from: 'demon_king_sovereign', to: 'gen_5', tone: 'darkness' },
  { from: 'demon_king_sovereign', to: 'gen_6', tone: 'darkness' },
  { from: 'demon_king_sovereign', to: 'gen_7', tone: 'darkness' },
  { from: 'demon_king_sovereign', to: 'gen_8', tone: 'darkness' },

  // Inner Ring Silk Perimeter
  { from: 'gen_7', to: 'gen_8', tone: 'darkness' },
  { from: 'gen_8', to: 'gen_3', tone: 'darkness' },
  { from: 'gen_3', to: 'gen_4', tone: 'darkness' },
  { from: 'gen_4', to: 'gen_2', tone: 'darkness' },
  { from: 'gen_2', to: 'gen_6', tone: 'darkness' },
  { from: 'gen_6', to: 'gen_5', tone: 'darkness' },
  { from: 'gen_5', to: 'gen_pyra', tone: 'darkness' },
  { from: 'gen_pyra', to: 'gen_7', tone: 'darkness' },

  // Act I Harbinger Web + Malakor Escape Strand toward Act II
  { from: 'harb_thalassa', to: 'gen_pyra', tone: 'harbinger' },
  { from: 'harb_malakor', to: 'gen_pyra', tone: 'harbinger' },
  { from: 'harb_thalassa', to: 'harb_malakor', tone: 'harbinger' },
  { from: 'harb_malakor', to: 'gen_2', tone: 'escape' },
  { from: 'harb_malakor', to: 'harb_bramok', tone: 'escape' },

  // Act II Web
  { from: 'gen_2', to: 'harb_bramok', tone: 'harbinger' },

  // Act III Web + Nyxor Sneak-Peek Tethers
  { from: 'god_nyxor', to: 'harb_zephyria', tone: 'tether' },
  { from: 'god_nyxor', to: 'harb_4', tone: 'tether' },
  { from: 'god_nyxor', to: 'gen_3', tone: 'tether' },
  { from: 'gen_3', to: 'harb_zephyria', tone: 'harbinger' },
  { from: 'gen_4', to: 'harb_4', tone: 'harbinger' },
  { from: 'gen_4', to: 'harb_5', tone: 'harbinger' },
  { from: 'harb_zephyria', to: 'harb_4', tone: 'harbinger' },
  { from: 'harb_4', to: 'harb_5', tone: 'harbinger' },
  { from: 'harb_5', to: 'harb_bramok', tone: 'harbinger' },

  // Outer Fringe Strands
  { from: 'gen_5', to: 'harb_6', tone: 'tether' },
  { from: 'harb_malakor', to: 'harb_6', tone: 'tether' },
  { from: 'harb_6', to: 'harb_7', tone: 'tether' },
  { from: 'harb_7', to: 'harb_8', tone: 'tether' },
  { from: 'harb_8', to: 'harb_9', tone: 'tether' },
  { from: 'harb_9', to: 'harb_bramok', tone: 'tether' },
  { from: 'gen_6', to: 'harb_8', tone: 'tether' },
  { from: 'god_khaos_vorn', to: 'harb_10', tone: 'tether' },
  { from: 'harb_10', to: 'harb_11', tone: 'tether' },
  { from: 'harb_11', to: 'harb_thalassa', tone: 'tether' },
  { from: 'god_aetherion', to: 'harb_12', tone: 'tether' },
  { from: 'harb_12', to: 'gen_8', tone: 'tether' },
];

const PIXEL_OCTAGON_CLIP =
  'polygon(22% 0%, 78% 0%, 100% 22%, 100% 78%, 78% 100%, 22% 100%, 0% 78%, 0% 22%)';
const PIXEL_DIAMOND_CLIP = 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';

const OccultNodeSigil: React.FC<{
  node: OrderNodeDef;
  status: OrderRevealStatus;
  size: number;
}> = ({ node, status, size }) => {
  const unmasked = status === 'revealed' || status === 'defeated' || status === 'escaped';
  const defeated = status === 'defeated';
  const escaped = status === 'escaped';
  const sneakPeek = status === 'sneak_peek';

  const accent = defeated
    ? '#34D399'
    : escaped
    ? '#F472B6'
    : sneakPeek
    ? '#E879F9'
    : node.branch === 'chaos_god'
    ? '#C084FC'
    : node.branch === 'demon_king'
    ? '#F43F5E'
    : node.branch === 'chaos_harbinger'
    ? '#38BDF8'
    : '#FB923C';

  if (unmasked && !escaped && node.bossPortraitId) {
    return (
      <div
        className={`overflow-hidden flex items-center justify-center pixelated ${
          defeated ? 'grayscale opacity-70' : ''
        }`}
        style={{ width: size - 10, height: size - 10 }}
      >
        <BossPortrait bossId={node.bossPortraitId} size={size - 10} />
      </div>
    );
  }

  return (
    <svg
      width={size - 10}
      height={size - 10}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className="pixelated"
      aria-hidden="true"
    >
      {escaped ? (
        /* Fractured Rift Tear / Missing Glyph */
        <g>
          <rect x="7" y="1" width="2" height="4" fill="#F472B6" />
          <rect x="5" y="5" width="4" height="2" fill="#E879F9" />
          <rect x="7" y="7" width="4" height="2" fill="#F43F5E" />
          <rect x="6" y="9" width="2" height="5" fill="#F472B6" />
          <rect x="3" y="4" width="1" height="2" fill="#FBCFE8" />
          <rect x="12" y="10" width="1" height="2" fill="#FBCFE8" />
        </g>
      ) : sneakPeek ? (
        /* Awakening Cosmic Eye (Act III Chaos God Sneak Peek) */
        <g>
          <rect x="2" y="6" width="12" height="4" fill="#3B0764" />
          <rect x="3" y="5" width="10" height="1" fill="#E879F9" />
          <rect x="3" y="10" width="10" height="1" fill="#E879F9" />
          <rect x="5" y="6" width="6" height="4" fill="#C026D3" />
          <rect x="7" y="6" width="2" height="4" fill="#0B0E14" />
          <rect x="7" y="7" width="1" height="2" fill="#FDE047" />
        </g>
      ) : unmasked ? (
        /* Unmasked Sovereign / Envoy Crest */
        node.branch === 'demon_king' ? (
          <g>
            <rect x="3" y="2" width="2" height="3" fill={accent} />
            <rect x="7" y="1" width="2" height="4" fill={accent} />
            <rect x="11" y="2" width="2" height="3" fill={accent} />
            <rect x="3" y="5" width="10" height="4" fill={accent} />
            <rect x="5" y="9" width="6" height="4" fill={accent} opacity="0.85" />
            <rect x="5" y="7" width="2" height="2" fill="#0B0E14" />
            <rect x="9" y="7" width="2" height="2" fill="#0B0E14" />
          </g>
        ) : (
          <g>
            <rect x="6" y="2" width="4" height="2" fill={accent} />
            <rect x="4" y="4" width="8" height="4" fill={accent} />
            <rect x="3" y="8" width="10" height="3" fill={accent} opacity="0.85" />
            <rect x="5" y="11" width="6" height="3" fill={accent} opacity="0.65" />
            <rect x="7" y="6" width="2" height="4" fill="#0B0E14" />
          </g>
        )
      ) : status === 'clues_found' ? (
        /* Half-Cracked Seal with Ember/Cyan Slit */
        <g>
          <rect x="4" y="3" width="8" height="10" fill="#1E293B" />
          <rect x="6" y="2" width="4" height="2" fill={accent} opacity="0.65" />
          <rect x="4" y="7" width="8" height="2" fill={accent} />
          <rect x="7" y="6" width="2" height="4" fill="#FDE047" />
        </g>
      ) : (
        /* Hooded Veiled Astral Sigil (NO question-mark blocks) */
        <g>
          <rect x="5" y="3" width="6" height="2" fill="#334155" />
          <rect x="4" y="5" width="8" height="6" fill="#1E293B" />
          <rect x="5" y="11" width="6" height="2" fill="#0F172A" />
          <rect x="6" y="7" width="4" height="1" fill={accent} opacity="0.7" />
          <rect x="7" y="6" width="2" height="4" fill={accent} opacity="0.35" />
        </g>
      )}
    </svg>
  );
};

function getShortWebLabel(node: OrderNodeDef, status: OrderRevealStatus): string {
  if (status === 'escaped') return `${node.revealedName} · Missing`;
  if (status === 'sneak_peek') return `${node.revealedName} · Gaze`;
  if (status === 'revealed' || status === 'defeated') {
    if (node.id === 'demon_king_sovereign') return 'Demon King';
    return node.revealedName;
  }
  return node.actTag === 'Beyond' ? 'Veiled' : `${node.actTag} Seal`;
}

export const OrderView: React.FC<OrderViewProps> = ({
  state,
  onHuntOrderNode,
  onShowOnMap,
}) => {
  const [selectedId, setSelectedId] = useState<string>('gen_pyra');
  const [actFilter, setActFilter] = useState<'all' | OrderActTag>('all');

  const progressMap = useMemo(() => {
    const out: Record<string, ReturnType<typeof getOrderNodeProgress>> = {};
    ALL_ORDER_NODES.forEach((n) => {
      out[n.id] = getOrderNodeProgress(n, state);
    });
    return out;
  }, [state]);

  const act1DefeatedGen = DARKNESS_GENERAL_NODES.filter(
    (n) => n.actTag === 'Act I' && progressMap[n.id]?.status === 'defeated'
  ).length;
  const defeatedHarb = CHAOS_HARBINGER_NODES.filter(
    (n) => progressMap[n.id]?.status === 'defeated'
  ).length;
  const escapedHarb = CHAOS_HARBINGER_NODES.filter(
    (n) => progressMap[n.id]?.status === 'escaped'
  ).length;

  const selectedNode =
    ALL_ORDER_NODES.find((n) => n.id === selectedId) ?? DARKNESS_GENERAL_NODES[0];
  const selProg = progressMap[selectedNode.id];

  const isNodeDimmed = (node: OrderNodeDef) => {
    if (actFilter === 'all') return false;
    return node.actTag !== actFilter && node.alsoActTag !== actFilter;
  };

  return (
    <div className="flex flex-col gap-3 pb-4">
      {/* Header Strip — Clean unboxed metadata, zero power numbers */}
      <div className="rounded-lg bg-[#0D1018] border-2 border-[#0B0E14] pixel-panel px-4 py-2.5 text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h2 className="text-sm sm:text-base font-extrabold font-pixel text-fuchsia-300">
            The Order
          </h2>
          <span className="text-[11px] text-slate-400">
            Astral Conspiracy Web
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-[11px] font-mono-num text-slate-300">
          <span className="text-orange-300 font-bold">
            Act I General {act1DefeatedGen}/1
          </span>
          <span className="text-slate-700" aria-hidden="true">·</span>
          <span className="text-sky-300 font-bold">
            Harbingers {defeatedHarb} Slain{escapedHarb > 0 ? ` · ${escapedHarb} Missing` : ''}
          </span>
          <span className="text-slate-700" aria-hidden="true">·</span>
          <span className="text-fuchsia-300 font-bold">
            Realms {state.reclaimedContinents.length}/{WORLD_CONTINENT_COUNT}
          </span>
        </div>
      </div>

      {/* Interactive Act Filter Bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0E121B] border border-slate-800">
          {(['all', 'Act I', 'Act II', 'Act III'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActFilter(tab)}
              className={`px-2.5 py-1 rounded text-[11px] font-extrabold transition-colors whitespace-nowrap ${
                actFilter === tab
                  ? 'bg-fuchsia-500/25 text-fuchsia-200 border border-fuchsia-400/50'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'all' ? 'Full Web' : tab}
            </button>
          ))}
        </div>

        <div className="text-[11px] text-slate-400 flex items-center gap-2">
          <span>I: 1 Gen · 2 Harb</span>
          <span aria-hidden="true">·</span>
          <span>II: 1 Gen · 2 Harb</span>
          <span aria-hidden="true">·</span>
          <span>III: 2 Gen · 3 Harb · 1 God Gaze</span>
        </div>
      </div>

      {/* Occult Pixel Spider-Web Conspiracy Canvas */}
      <div className="rounded-lg bg-[#080A11] border-2 border-[#0B0E14] pixel-panel overflow-x-auto">
        <div
          className="relative min-w-[760px] h-[510px] sm:h-[550px] w-full select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 53%, rgba(88,28,135,0.16) 0%, rgba(15,23,42,0.45) 45%, #07090F 100%)',
          }}
        >
          {/* Pixelated Spider-Web Concentric Silk Rings + Radial Diagonal Strands */}
          <svg
            viewBox="0 0 1000 560"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
            className="absolute inset-0 w-full h-full pointer-events-none pixelated"
          >
            {/* 3 Concentric Octagonal Silk Rings around Demon King (500, 297) */}
            {[96, 195, 295].map((rx, idx) => {
              const cx = 500;
              const cy = 297;
              const ry = Math.round(rx * 0.68);
              const pts = [
                `${cx},${cy - ry}`,
                `${cx + Math.round(rx * 0.72)},${cy - Math.round(ry * 0.72)}`,
                `${cx + rx},${cy}`,
                `${cx + Math.round(rx * 0.72)},${cy + Math.round(ry * 0.72)}`,
                `${cx},${cy + ry}`,
                `${cx - Math.round(rx * 0.72)},${cy + Math.round(ry * 0.72)}`,
                `${cx - rx},${cy}`,
                `${cx - Math.round(rx * 0.72)},${cy - Math.round(ry * 0.72)}`,
              ].join(' ');
              return (
                <polygon
                  key={`ring_${idx}`}
                  points={pts}
                  fill="none"
                  stroke={
                    idx === 0
                      ? 'rgba(244,63,94,0.22)'
                      : idx === 1
                      ? 'rgba(168,85,247,0.16)'
                      : 'rgba(56,189,248,0.12)'
                  }
                  strokeWidth="1.5"
                  strokeDasharray={idx === 2 ? '5 7' : undefined}
                />
              );
            })}

            {/* Web Filaments Between Nodes */}
            {WEB_EDGES.map((edge, idx) => {
              const a = NODE_COORDS[edge.from];
              const b = NODE_COORDS[edge.to];
              if (!a || !b) return null;

              const fromNode = ALL_ORDER_NODES.find((n) => n.id === edge.from);
              const toNode = ALL_ORDER_NODES.find((n) => n.id === edge.to);
              const isHighlighted = selectedId === edge.from || selectedId === edge.to;
              const isEscapedEdge =
                edge.tone === 'escape' &&
                (progressMap[edge.from]?.status === 'escaped' ||
                  progressMap[edge.to]?.status === 'escaped');

              const dimmed =
                actFilter !== 'all' &&
                fromNode &&
                toNode &&
                isNodeDimmed(fromNode) &&
                isNodeDimmed(toNode);

              const stroke = isHighlighted
                ? '#FBBF24'
                : isEscapedEdge
                ? '#F472B6'
                : edge.tone === 'chaos'
                ? 'rgba(192,132,252,0.52)'
                : edge.tone === 'darkness'
                ? 'rgba(251,146,60,0.42)'
                : edge.tone === 'harbinger'
                ? 'rgba(56,189,248,0.44)'
                : edge.tone === 'escape'
                ? 'rgba(244,114,182,0.2)'
                : 'rgba(148,163,184,0.22)';

              const x1 = Math.round(a.x * 10);
              const y1 = Math.round(a.y * 5.6);
              const x2 = Math.round(b.x * 10);
              const y2 = Math.round(b.y * 5.6);

              return (
                <line
                  key={`${edge.from}_${edge.to}_${idx}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeOpacity={dimmed ? 0.2 : 1}
                  strokeWidth={isHighlighted ? 2.8 : isEscapedEdge ? 2.4 : 1.5}
                  strokeDasharray={
                    isEscapedEdge
                      ? '7 5'
                      : edge.tone === 'tether' || edge.tone === 'escape'
                      ? '4 6'
                      : undefined
                  }
                />
              );
            })}
          </svg>

          {/* Subtle Quadrant Orientation Labels (Unboxed Text) */}
          <span className="absolute left-3 top-2.5 text-[10px] font-bold font-pixel text-sky-400/80 pointer-events-none">
            Act I · Pelagos
          </span>
          <span className="absolute left-1/2 -translate-x-1/2 top-2 text-[10px] font-bold font-pixel text-fuchsia-400/80 pointer-events-none">
            Apex · Chaos Gods
          </span>
          <span className="absolute right-3 top-2.5 text-[10px] font-bold font-pixel text-cyan-300/80 pointer-events-none">
            Act III · Aetheris
          </span>
          <span className="absolute right-3 bottom-2.5 text-[10px] font-bold font-pixel text-amber-300/80 pointer-events-none">
            Act II · Terravora
          </span>

          {/* Occult Pixel Nodes */}
          {ALL_ORDER_NODES.map((node) => {
            const coord = NODE_COORDS[node.id];
            if (!coord) return null;
            const prog = progressMap[node.id];
            const isSel = selectedNode.id === node.id;
            const isDef = prog.status === 'defeated';
            const isEsc = prog.status === 'escaped';
            const isSneak = prog.status === 'sneak_peek';
            const isRev = prog.isUnmasked;
            const dimmed = isNodeDimmed(node);

            const ringColor = isSel
              ? '#FBBF24'
              : isDef
              ? '#34D399'
              : isEsc
              ? '#F472B6'
              : isSneak
              ? '#E879F9'
              : isRev
              ? '#F43F5E'
              : prog.cluesMet > 0
              ? '#F59E0B'
              : node.branch === 'chaos_god'
              ? '#9333EA'
              : node.branch === 'demon_king'
              ? '#BE123C'
              : node.branch === 'chaos_harbinger'
              ? '#0369A1'
              : '#475569';

            const clipPath =
              coord.shape === 'diamond' ? PIXEL_DIAMOND_CLIP : PIXEL_OCTAGON_CLIP;

            return (
              <div
                key={node.id}
                style={{
                  left: `${coord.x}%`,
                  top: `${coord.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className={`absolute flex flex-col items-center transition-opacity duration-150 ${
                  dimmed ? 'opacity-25' : 'opacity-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  title={
                    isRev || isSneak
                      ? node.revealedName
                      : node.maskedName
                  }
                  style={{
                    width: coord.sizePx,
                    height: coord.sizePx,
                    clipPath,
                    backgroundColor: ringColor,
                    padding: '2px',
                    filter: isSel
                      ? 'drop-shadow(0 0 8px rgba(251,191,36,0.7))'
                      : isEsc
                      ? 'drop-shadow(0 0 7px rgba(244,114,182,0.55))'
                      : isSneak
                      ? 'drop-shadow(0 0 8px rgba(232,121,249,0.55))'
                      : 'drop-shadow(2px 3px 0 #04060A)',
                  }}
                  className={`relative flex items-center justify-center transition-transform duration-150 hover:scale-110 ${
                    isSel ? 'scale-110 z-20' : 'z-10'
                  }`}
                >
                  <div
                    style={{ clipPath }}
                    className="w-full h-full bg-[#0C101B] flex items-center justify-center"
                  >
                    <OccultNodeSigil
                      node={node}
                      status={prog.status}
                      size={coord.sizePx}
                    />
                  </div>
                  {isDef && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 border border-[#0B0E14] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#0B0E14]" strokeWidth={3} />
                    </span>
                  )}
                </button>

                <span
                  className={`mt-1 text-[9px] sm:text-[10px] font-bold font-pixel leading-none whitespace-nowrap px-1.5 py-0.5 ${
                    isSel
                      ? 'text-amber-300 bg-[#07090F]/95'
                      : isEsc
                      ? 'text-pink-300 bg-[#07090F]/95'
                      : isSneak
                      ? 'text-fuchsia-300 bg-[#07090F]/95'
                      : isDef
                      ? 'text-emerald-300 bg-[#07090F]/90'
                      : isRev
                      ? 'text-white bg-[#07090F]/90'
                      : 'text-slate-500 bg-[#07090F]/75'
                  }`}
                >
                  {getShortWebLabel(node, prog.status)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Order Target Dossier (Zero Power Numbers) */}
      <div className="rounded-lg bg-[#121723] border-2 border-[#0B0E14] pixel-panel px-4 py-3 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div
            style={{ clipPath: PIXEL_OCTAGON_CLIP }}
            className={`w-12 h-12 flex items-center justify-center shrink-0 p-[2px] ${
              selProg.status === 'defeated'
                ? 'bg-emerald-400'
                : selProg.status === 'escaped'
                ? 'bg-pink-400'
                : selProg.status === 'sneak_peek'
                ? 'bg-fuchsia-400'
                : selProg.isUnmasked
                ? 'bg-rose-400'
                : 'bg-slate-600'
            }`}
          >
            <div
              style={{ clipPath: PIXEL_OCTAGON_CLIP }}
              className="w-full h-full bg-[#0A0D15] flex items-center justify-center"
            >
              <OccultNodeSigil
                node={selectedNode}
                status={selProg.status}
                size={44}
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-extrabold font-pixel text-white">
                {selProg.isUnmasked || selProg.isSneakPeek
                  ? selectedNode.revealedName
                  : selectedNode.maskedName}
              </span>
              <span className="text-[11px] text-slate-400">
                {selProg.isUnmasked
                  ? selectedNode.title
                  : selProg.isSneakPeek
                  ? 'Chaos God Glimpse'
                  : selectedNode.regionLabel}
              </span>
              {selProg.status === 'escaped' && (
                <span className="text-[10px] font-extrabold font-pixel text-pink-300">
                  · Missing / Escaped to Terravora
                </span>
              )}
              {selProg.status === 'defeated' && (
                <span className="text-[10px] font-extrabold font-pixel text-emerald-400">
                  · Vanquished
                </span>
              )}
              {selProg.status === 'sneak_peek' && (
                <span className="text-[10px] font-extrabold font-pixel text-fuchsia-300">
                  · Veil Stirring
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-slate-300 leading-relaxed">
              {selProg.status === 'escaped' && selectedNode.loreEscaped
                ? selectedNode.loreEscaped
                : selProg.isUnmasked
                ? selectedNode.loreRevealed
                : selectedNode.loreMasked}
            </p>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
              {selectedNode.clues.map((clue) => {
                const met = clue.check(state);
                return (
                  <span
                    key={clue.id}
                    className={`inline-flex items-center gap-1.5 ${
                      met ? 'text-emerald-300 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 border border-[#0B0E14] ${
                        met ? 'bg-emerald-400' : 'bg-slate-600'
                      }`}
                    />
                    <span>{clue.label}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {selProg.isUnmasked && (
            <button
              type="button"
              onClick={() => onShowOnMap(selectedNode)}
              className="pixel-btn px-3 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 border-2 border-[#0B0E14] text-white text-xs font-extrabold font-pixel flex items-center gap-1.5 whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Show on Map</span>
            </button>
          )}

          {selectedNode.playableInCh1 && selectedNode.huntActionKind ? (
            <button
              type="button"
              onClick={() => onHuntOrderNode(selectedNode)}
              className={`pixel-btn px-4 py-2 rounded-lg border-2 border-[#0B0E14] text-xs font-extrabold font-pixel flex items-center gap-1.5 whitespace-nowrap ${
                selProg.status === 'defeated'
                  ? 'bg-emerald-400 text-[#0B0E14]'
                  : selProg.status === 'escaped'
                  ? 'bg-pink-400 text-[#0B0E14]'
                  : 'bg-[#B9D86A] text-[#0B0E14]'
              }`}
            >
              <Swords className="w-3.5 h-3.5" />
              <span>
                {selProg.status === 'defeated'
                  ? 'Rematch'
                  : selProg.status === 'escaped'
                  ? 'Track Trail'
                  : 'Challenge'}
              </span>
            </button>
          ) : !selectedNode.playableInCh1 ? (
            <div className="px-3 py-2 rounded-lg bg-[#1B2232] border-2 border-slate-700 text-slate-300 text-xs font-bold font-pixel flex items-center gap-1.5 whitespace-nowrap">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>{selectedNode.actTag}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
