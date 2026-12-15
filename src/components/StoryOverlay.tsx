import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronRight, Lock, X } from 'lucide-react';
import { Act2AscensionId, EquipSlot, GameState, GearItem, HeroClassId } from '../types/game';
import {
  COMPANION_NAME,
  COMPANION_TITLE,
  STORY_BEATS,
  StoryBeatDef,
  StoryVignetteId,
  getHeroStoryText,
} from '../data/storyData';
import { BossPortrait, CompanionSprite, HeroSprite, LanternTone } from './GameArt';

const PixelVignetteArt: React.FC<{
  vignette: StoryVignetteId;
  lanternTone: LanternTone;
}> = ({ vignette, lanternTone }) => {
  const accent =
    lanternTone === 'violet'
      ? '#C084FC'
      : lanternTone === 'cyan'
      ? '#38BDF8'
      : '#F59E0B';

  return (
    <svg
      viewBox="0 0 180 64"
      shapeRendering="crispEdges"
      className="w-full h-24 sm:h-28 pixelated block bg-[#06080E]"
      aria-hidden="true"
    >
      {/* Sky gradient blocks */}
      <rect x="0" y="0" width="180" height="22" fill="#070912" />
      <rect x="0" y="22" width="180" height="18" fill="#0C1120" />
      <rect x="0" y="40" width="180" height="24" fill="#111827" />

      {/* Distant Pale Moon / Cosmic Eye */}
      <rect x="136" y="7" width="12" height="12" fill={accent} opacity="0.22" />
      <rect x="139" y="10" width="6" height="6" fill={accent} opacity="0.7" />
      {lanternTone === 'violet' && (
        <rect x="141" y="10" width="2" height="6" fill="#06080E" />
      )}

      {vignette === 'blight_gate' && (
        <g>
          {/* Valenport Stone Battlements & Green Cistern Mist */}
          <rect x="10" y="18" width="26" height="32" fill="#1E293B" />
          <rect x="14" y="14" width="6" height="4" fill="#1E293B" />
          <rect x="26" y="14" width="6" height="4" fill="#1E293B" />
          <rect x="52" y="24" width="76" height="26" fill="#172033" />
          <rect x="80" y="34" width="20" height="16" fill="#06080E" />
          <rect x="0" y="48" width="180" height="10" fill="#14532D" opacity="0.55" />
          <rect x="20" y="46" width="54" height="4" fill="#4ADE80" opacity="0.45" />
          <rect x="94" y="45" width="62" height="5" fill="#4ADE80" opacity="0.4" />
        </g>
      )}

      {vignette === 'corsair_docks' && (
        <g>
          {/* Sea-wall, Burning Chain Tower, Corsair Sail */}
          <rect x="0" y="42" width="180" height="22" fill="#0A192F" />
          <rect x="14" y="16" width="20" height="32" fill="#1E293B" />
          <rect x="22" y="22" width="4" height="6" fill="#F59E0B" />
          <rect x="74" y="20" width="4" height="24" fill="#334155" />
          <rect x="78" y="22" width="18" height="14" fill="#0F172A" />
          <rect x="64" y="42" width="38" height="6" fill="#475569" />
          <rect x="34" y="38" width="30" height="2" fill="#94A3B8" />
        </g>
      )}

      {vignette === 'lighthouse' && (
        <g>
          {/* Crooked Lighthouse Beam over Reef */}
          <rect x="0" y="44" width="180" height="20" fill="#091526" />
          <rect x="34" y="14" width="12" height="32" fill="#1E293B" />
          <rect x="36" y="10" width="8" height="4" fill={accent} />
          <polygon points="44,11 168,26 168,36 44,14" fill={accent} opacity="0.22" />
          <rect x="12" y="42" width="48" height="6" fill="#0F172A" />
        </g>
      )}

      {vignette === 'frost_spire' && (
        <g>
          {/* Jagged Frostcrown Peaks & Cracked Violet Rune */}
          <polygon points="40,50 68,10 96,50" fill="#1E293B" />
          <polygon points="82,50 112,16 142,50" fill="#0F172A" />
          <rect x="66" y="14" width="4" height="16" fill="#38BDF8" opacity="0.6" />
          <rect x="67" y="18" width="2" height="12" fill="#E879F9" />
        </g>
      )}

      {vignette === 'cinder_harbor' && (
        <g>
          {/* Solstice Burning Docks */}
          <rect x="0" y="44" width="180" height="20" fill="#1C1018" />
          <rect x="16" y="22" width="32" height="24" fill="#291D2B" />
          <rect x="58" y="16" width="28" height="30" fill="#1F1624" />
          <rect x="26" y="36" width="14" height="8" fill="#F97316" />
          <rect x="66" y="32" width="12" height="10" fill="#FB7185" />
          <rect x="98" y="38" width="60" height="4" fill="#F97316" opacity="0.45" />
        </g>
      )}

      {vignette === 'abyss_rift' && (
        <g>
          {/* Torn Vertical Rift in Pixel Space */}
          <rect x="0" y="46" width="180" height="18" fill="#090D16" />
          <rect x="86" y="6" width="8" height="44" fill="#3B0764" />
          <rect x="88" y="10" width="4" height="36" fill="#E879F9" />
          <rect x="89" y="14" width="2" height="28" fill="#FDF4FF" />
          <rect x="74" y="22" width="6" height="2" fill="#F472B6" />
          <rect x="100" y="30" width="6" height="2" fill="#F472B6" />
        </g>
      )}

      {vignette === 'drowned_crown' && (
        <g>
          {/* Sunken Crown Silhouette in Black Tide */}
          <rect x="0" y="42" width="180" height="22" fill="#050814" />
          <rect x="72" y="28" width="36" height="14" fill="#1E1B4B" />
          <rect x="74" y="22" width="6" height="6" fill="#C084FC" />
          <rect x="87" y="19" width="6" height="9" fill="#E879F9" />
          <rect x="100" y="22" width="6" height="6" fill="#C084FC" />
          <rect x="30" y="48" width="120" height="2" fill="#38BDF8" opacity="0.45" />
        </g>
      )}

      {vignette === 'storm_wall' && (
        <g>
          {/* Dead Calm Sea + Distant Amber Lightning Wall */}
          <rect x="0" y="44" width="180" height="20" fill="#050711" />
          <rect x="116" y="6" width="58" height="38" fill="#451A03" opacity="0.55" />
          <rect x="132" y="8" width="2" height="22" fill="#FDE047" />
          <rect x="134" y="20" width="6" height="2" fill="#FDE047" />
          <rect x="138" y="22" width="2" height="18" fill="#F59E0B" />
          <rect x="156" y="12" width="2" height="24" fill="#FBBF24" opacity="0.8" />
        </g>
      )}
    </svg>
  );
};

export const StoryBeatModal: React.FC<{
  beat: StoryBeatDef;
  heroClass: HeroClassId;
  ascendedClass?: Act2AscensionId | null;
  outfitId: string;
  equipped?: Partial<Record<EquipSlot, GearItem | null>>;
  onComplete: () => void;
}> = ({ beat, heroClass, ascendedClass, outfitId, equipped, onComplete }) => {
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    setLineIdx(0);
  }, [beat.id]);

  const currentLine = beat.lines[Math.min(lineIdx, beat.lines.length - 1)];
  const isLast = lineIdx >= beat.lines.length - 1;
  const lineText = getHeroStoryText(currentLine, heroClass);

  const handleAdvance = () => {
    if (isLast) {
      onComplete();
    } else {
      setLineIdx((i) => i + 1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleAdvance();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="fixed inset-0 z-[85] bg-black/80 flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-lg bg-[#0D111A] border-2 border-[#0B0E14] pixel-panel overflow-hidden text-white shadow-2xl">
        {/* Visual Pixel Vignette */}
        <div className="relative border-b-2 border-[#0B0E14]">
          <PixelVignetteArt vignette={beat.vignette} lanternTone={beat.lanternTone} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D111A] via-transparent to-black/30 pointer-events-none" />
          <div className="absolute left-3.5 bottom-2.5 right-3.5 flex items-end justify-between gap-2">
            <div>
              <div className="text-[10px] font-bold font-pixel text-amber-300">
                {beat.title}
              </div>
              <h3 className="text-sm sm:text-base font-extrabold font-pixel text-white leading-tight">
                {beat.subtitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onComplete}
              className="px-2 py-1 rounded bg-[#0B0E14]/85 border border-slate-700 text-[10px] font-bold text-slate-300 hover:text-white"
            >
              Skip
            </button>
          </div>
        </div>

        {/* Pixel Cast & Compact Dialogue */}
        <div className="p-4 flex items-center gap-3.5">
          <div className="w-20 h-20 rounded-lg bg-[#070A11] border-2 border-slate-800 flex items-center justify-center shrink-0 overflow-hidden">
            {currentLine.speaker === 'vesper' ? (
              <CompanionSprite size={68} lanternTone={beat.lanternTone} />
            ) : currentLine.speaker === 'hero' ? (
              <HeroSprite
                heroClass={heroClass}
                ascendedClass={ascendedClass}
                outfitId={outfitId}
                equipped={equipped}
                size={68}
              />
            ) : currentLine.speaker === 'enemy' && beat.bossPortraitId ? (
              <BossPortrait bossId={beat.bossPortraitId} size={68} />
            ) : (
              <CompanionSprite size={68} lanternTone={beat.lanternTone} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-extrabold font-pixel">
              <span
                className={
                  currentLine.speaker === 'vesper'
                    ? beat.lanternTone === 'violet'
                      ? 'text-fuchsia-300'
                      : beat.lanternTone === 'cyan'
                      ? 'text-sky-300'
                      : 'text-amber-300'
                    : currentLine.speaker === 'enemy'
                    ? 'text-rose-300'
                    : currentLine.speaker === 'hero'
                    ? 'text-[#B9D86A]'
                    : 'text-slate-300'
                }
              >
                {currentLine.name}
              </span>
              {currentLine.speaker === 'vesper' && (
                <span className="text-[10px] font-normal text-slate-400">
                  · {COMPANION_TITLE}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
              {lineText}
            </p>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="px-4 pb-3.5 flex items-center justify-between gap-2">
          <div className="text-[10px] font-mono-num text-slate-400">
            {lineIdx + 1} / {beat.lines.length}
          </div>
          <button
            type="button"
            onClick={handleAdvance}
            className="pixel-btn px-4 py-2 rounded-lg bg-[#B9D86A] border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold font-pixel inline-flex items-center gap-1"
          >
            <span>{isLast ? 'Continue' : 'Next'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const ChronicleModal: React.FC<{
  state: GameState;
  onReplayBeat: (beat: StoryBeatDef) => void;
  onClose: () => void;
}> = ({ state, onReplayBeat, onClose }) => {
  const seen = state.seenStoryBeats ?? [];
  const [filterAct, setFilterAct] = useState<'all' | 'prologue' | 'act1'>('all');

  const isBeatUnlocked = (beat: StoryBeatDef): boolean => {
    if (seen.includes(beat.id)) return true;
    const hs = state.highestStage ?? 1;
    if (beat.id === 'prologue_1_intro') return hs >= 1;
    if (beat.id === 'prologue_2_market') return hs >= 4;
    if (beat.id === 'prologue_5_port_pre') return hs >= 13;
    if (beat.id === 'prologue_5_port_post') return hs >= 18 || state.liberatedNodes.includes('valenport_prologue');
    if (beat.id === 'act1_i1_intro') return hs >= 18;
    if (beat.id === 'act1_i5_reef_post') return hs >= 31 || state.liberatedNodes.includes('reef_trade_city');
    if (beat.id === 'act1_frostcrown_post') return Boolean(state.frostspireNormalCleared);
    if (beat.id === 'act1_malakor_escape') {
      return (
        (state.escapedOrderNodes ?? []).includes('harb_malakor') ||
        (state.defeatedOrderNodes ?? []).includes('harb_malakor')
      );
    }
    if (beat.id === 'act1_i13_pyra_pre') return hs >= 56;
    if (beat.id === 'act1_i13_pyra_post') return state.liberatedNodes.includes('solstice_harbor');
    if (beat.id === 'act1_thalassa_pre' || beat.id === 'act1_thalassa_post') {
      return state.reclaimedContinents.includes('water');
    }
    return false;
  };

  const entries = STORY_BEATS.filter(
    (b) => filterAct === 'all' || b.act === filterAct
  );
  const unlockedCount = STORY_BEATS.filter(isBeatUnlocked).length;

  return (
    <div className="fixed inset-0 z-[80] bg-black/75 flex items-center justify-center p-3">
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-lg bg-[#101521] border-2 border-[#0B0E14] pixel-panel text-white overflow-hidden">
        <div className="px-4 py-3 bg-[#161D2D] border-b-2 border-[#0B0E14] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-amber-300" />
            <div>
              <h3 className="text-sm font-extrabold font-pixel text-amber-200">
                War Chronicle
              </h3>
              <div className="text-[10px] text-slate-400">
                {COMPANION_NAME} · {unlockedCount}/{STORY_BEATS.length} Recorded
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Chronicle"
            className="w-8 h-8 rounded bg-[#0B0E14] border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Companion Banner & Act Tabs */}
        <div className="px-4 py-2.5 bg-[#0B0E17] border-b border-slate-800 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <CompanionSprite
              size={38}
              lanternTone={
                state.reclaimedContinents.includes('water')
                  ? 'violet'
                  : (state.highestStage ?? 1) >= 18
                  ? 'cyan'
                  : 'amber'
              }
            />
            <span className="text-xs text-slate-300">
              “I chart the lanterns that go out, and the eyes that open behind them.”
            </span>
          </div>

          <div className="inline-flex items-center gap-1 p-0.5 rounded bg-[#141A29] border border-slate-800">
            {(['all', 'prologue', 'act1'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterAct(tab)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold whitespace-nowrap ${
                  filterAct === tab
                    ? 'bg-amber-400 text-[#0B0E14]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'all' ? 'All' : tab === 'prologue' ? 'Prologue' : 'Act I'}
              </button>
            ))}
          </div>
        </div>

        {/* Chronicle List */}
        <div className="p-4 overflow-y-auto flex flex-col gap-2.5">
          {entries.map((beat) => {
            const unlocked = isBeatUnlocked(beat);
            return (
              <div
                key={beat.id}
                className={`rounded-lg border p-3 flex items-start justify-between gap-3 ${
                  unlocked
                    ? 'bg-[#151B2A] border-slate-700'
                    : 'bg-[#0C1019] border-slate-800/80 opacity-60'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[11px] font-bold font-pixel">
                    <span
                      className={
                        beat.act === 'prologue' ? 'text-amber-300' : 'text-sky-300'
                      }
                    >
                      {unlocked ? beat.chronicleTitle : `${beat.title} · Sealed`}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {unlocked
                      ? beat.chronicleSummary
                      : 'Advance the campaign to record this page.'}
                  </p>
                </div>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onReplayBeat(beat)}
                    className="pixel-btn px-2.5 py-1.5 rounded bg-[#222B3F] hover:bg-slate-700 border border-[#0B0E14] text-[10px] font-extrabold font-pixel text-amber-200 shrink-0"
                  >
                    Replay
                  </button>
                ) : (
                  <Lock className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
