import React, { useEffect } from 'react';
import { Check, Compass, Crown, Flame, Layers, Lock, Shield, Sparkles, Swords, X } from 'lucide-react';
import { Act2UnlockStatus } from '../data/gameData';
import { formatCompact } from '../utils/format';
import { FactionLogo } from './FactionLogo';
import { ResourceLogo } from './ResourceArt';
import { UnitLogo } from './TroopArt';

interface Act2SneakPeekModalProps {
  onClose: () => void;
  unlockStatus?: Act2UnlockStatus;
}

interface SneakPeekTile {
  id: string;
  title: string;
  tag: string;
  accentClass: string;
  borderClass: string;
  bgClass: string;
  visual: React.ReactNode;
}

const ACT2_SNEAK_PEEK_TILES: SneakPeekTile[] = [
  {
    id: 'terravora_continent',
    title: 'Terravora',
    tag: 'New Continent · Lv.31–75',
    accentClass: 'text-amber-300',
    borderClass: 'border-amber-500/60',
    bgClass: 'from-[#24160C] to-[#131015]',
    visual: <FactionLogo factionId="terravora" size={44} />,
  },
  {
    id: 'class_ascension',
    title: 'Class Ascension',
    tag: '2 Branches · Knight / Assassin · Cleric / Sorcerer',
    accentClass: 'text-cyan-300',
    borderClass: 'border-cyan-500/60',
    bgClass: 'from-[#0E1E2C] to-[#121421]',
    visual: (
      <div className="w-11 h-11 bg-[#101A28] border-2 border-cyan-400/70 flex items-center justify-center">
        <Crown className="w-6 h-6 text-cyan-300" />
      </div>
    ),
  },
  {
    id: 'three_dungeons',
    title: '3 Gear Dungeons',
    tag: 'Pyramid · Sanctum · Forge',
    accentClass: 'text-emerald-300',
    borderClass: 'border-emerald-500/60',
    bgClass: 'from-[#0F201A] to-[#11151E]',
    visual: <ResourceLogo kind="sunforgeRelic" size={44} />,
  },
  {
    id: 'mythic_gear',
    title: 'Mythic Gear',
    tag: '2–3 Substats · Lockstones',
    accentClass: 'text-fuchsia-300',
    borderClass: 'border-fuchsia-500/60',
    bgClass: 'from-[#221229] to-[#13131E]',
    visual: <ResourceLogo kind="lockstone" size={44} />,
  },
  {
    id: 'deep_mines',
    title: 'The Deep Mines',
    tag: '100 Sub-Floors · 10 Strata',
    accentClass: 'text-orange-300',
    borderClass: 'border-orange-500/60',
    bgClass: 'from-[#24150D] to-[#131117]',
    visual: (
      <div className="w-11 h-11 bg-[#1A100B] border-2 border-orange-500/70 flex items-center justify-center">
        <Layers className="w-6 h-6 text-orange-300" />
      </div>
    ),
  },
  {
    id: 'tier2_troops',
    title: 'Tier 2 Warband',
    tag: '5 Promoted Troop Classes',
    accentClass: 'text-sky-300',
    borderClass: 'border-sky-500/60',
    bgClass: 'from-[#0E1E2B] to-[#121621]',
    visual: <UnitLogo unitId="cavalry" size={44} />,
  },
];

export const Act2SneakPeekModal: React.FC<Act2SneakPeekModalProps> = ({
  onClose,
  unlockStatus,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const powerPct = unlockStatus
    ? Math.min(100, Math.round((unlockStatus.heroPower / unlockStatus.requiredPower) * 100))
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Act II Terravora Sneak Peek"
    >
      <div
        className="pointer-events-none fixed inset-0 bg-gradient-to-br from-amber-300/80 via-orange-400/55 to-fuchsia-500/40 animate-act2-flash"
        aria-hidden="true"
      />

      <div
        className="relative w-full max-w-lg bg-[#10141C] border-[3px] border-amber-400/80 pixel-panel shadow-[0_0_40px_rgba(245,158,11,0.28)] overflow-hidden text-white animate-act2-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pixelated Header */}
        <div className="relative px-4 py-3.5 bg-gradient-to-r from-[#24160A] via-[#171420] to-[#111520] border-b-2 border-amber-500/45 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 bg-amber-500/15 border-2 border-amber-400/70 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-extrabold font-pixel tracking-wider text-amber-300 uppercase">
                Act II · Phase I Preview
              </div>
              <h2 className="text-sm sm:text-base font-extrabold font-pixel text-white truncate">
                Beyond Pelagos: Terravora
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Act II Sneak Peek"
            className="w-10 h-10 bg-[#1C2232] hover:bg-slate-700 border-2 border-[#0B0E14] flex items-center justify-center text-slate-300 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Showcase + Three Ascension Seals */}
        <div className="p-3.5 sm:p-4 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {ACT2_SNEAK_PEEK_TILES.map((tile) => (
              <div
                key={tile.id}
                className={`bg-gradient-to-br ${tile.bgClass} border-2 ${tile.borderClass} p-3 flex flex-col items-center text-center gap-2`}
              >
                {tile.visual}
                <div className="min-w-0 w-full">
                  <div className={`text-xs font-extrabold font-pixel truncate ${tile.accentClass}`}>
                    {tile.title}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-300 mt-0.5 leading-tight">
                    {tile.tag}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {unlockStatus && (
            <div className="bg-[#0B0F17] border-2 border-amber-500/45 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold font-pixel uppercase tracking-wider text-amber-300">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Passage Seals</span>
                </span>
                <span className="font-mono-num text-slate-300">
                  {[
                    unlockStatus.finaleCleared,
                    unlockStatus.levelMet && unlockStatus.rankMet,
                    unlockStatus.powerMet,
                  ].filter(Boolean).length}
                  /3
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {/* Seal 1: Finale Boss */}
                <div
                  className={`border-2 px-2.5 py-2 flex items-center justify-between gap-2 ${
                    unlockStatus.finaleCleared
                      ? 'bg-emerald-950/50 border-emerald-400/70 text-emerald-200'
                      : 'bg-[#121826] border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-extrabold font-pixel truncate">Thalassa</div>
                    <div className="text-[9px] font-mono-num opacity-85 truncate">Pelagos Finale</div>
                  </div>
                  {unlockStatus.finaleCleared ? (
                    <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                  ) : (
                    <Swords className="w-4 h-4 text-rose-300 shrink-0" />
                  )}
                </div>

                {/* Seal 2: Lv.30 & Rank Adept III */}
                <div
                  className={`border-2 px-2.5 py-2 flex items-center justify-between gap-2 ${
                    unlockStatus.levelMet && unlockStatus.rankMet
                      ? 'bg-emerald-950/50 border-emerald-400/70 text-emerald-200'
                      : 'bg-[#121826] border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-extrabold font-pixel truncate">
                      Lv.{unlockStatus.heroLevel}/{unlockStatus.requiredLevel}
                    </div>
                    <div className="text-[9px] font-mono-num opacity-85 truncate">
                      {unlockStatus.requiredRankName}
                    </div>
                  </div>
                  {unlockStatus.levelMet && unlockStatus.rankMet ? (
                    <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                  ) : (
                    <Crown className="w-4 h-4 text-amber-300 shrink-0" />
                  )}
                </div>

                {/* Seal 3: 3/4 Act I Max Power (36K / 48K) */}
                <div
                  className={`border-2 px-2.5 py-2 flex flex-col justify-center gap-1 ${
                    unlockStatus.powerMet
                      ? 'bg-emerald-950/50 border-emerald-400/70 text-emerald-200'
                      : 'bg-[#121826] border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-extrabold font-pixel truncate">
                      {formatCompact(unlockStatus.heroPower)}/{formatCompact(unlockStatus.requiredPower)}
                    </span>
                    {unlockStatus.powerMet ? (
                      <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    ) : (
                      <Flame className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    )}
                  </div>
                  <div className="h-1.5 w-full bg-[#090D14] border border-slate-800 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        unlockStatus.powerMet ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                      style={{ width: `${powerPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800/90">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 min-w-0">
              {unlockStatus?.unlocked ? (
                <Sparkles className="w-4 h-4 text-emerald-300 shrink-0" />
              ) : (
                <Lock className="w-4 h-4 text-amber-300 shrink-0" />
              )}
              <span className="truncate font-pixel text-[10px]">
                {unlockStatus?.unlocked
                  ? 'Terravora Storm-Wall Shattered'
                  : 'Awaken all three seals'}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn min-h-[42px] px-4 py-2 bg-amber-400 hover:bg-amber-300 border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold font-pixel inline-flex items-center gap-1.5 shrink-0"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
