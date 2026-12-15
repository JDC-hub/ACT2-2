import { HeroClassId } from '../types/game';
import { LanternTone } from '../components/GameArt';

export type StoryVignetteId =
  | 'blight_gate'
  | 'corsair_docks'
  | 'lighthouse'
  | 'frost_spire'
  | 'cinder_harbor'
  | 'abyss_rift'
  | 'drowned_crown'
  | 'storm_wall';

export interface StoryDialogueLine {
  speaker: 'vesper' | 'hero' | 'enemy' | 'narrator';
  name: string;
  text: string;
  mageText?: string;
}

export interface StoryBeatDef {
  id: string;
  act: 'prologue' | 'act1';
  kind: 'intro_card' | 'pre_boss' | 'post_boss';
  title: string;
  subtitle: string;
  vignette: StoryVignetteId;
  lanternTone: LanternTone;
  bossPortraitId?: string;
  enemyName?: string;
  lines: StoryDialogueLine[];
  chronicleTitle: string;
  chronicleSummary: string;
}

export interface BattleBarkDef {
  id: string;
  triggerHpPct?: number; // triggers once when boss/enemy HP drops <= pct (or undefined = battle start)
  speaker: 'vesper' | 'boss';
  name: string;
  lanternTone: LanternTone;
  text: string;
}

export const COMPANION_NAME = 'Vesper';
export const COMPANION_TITLE = 'The Lantern-Warden';

export const STORY_BEATS: StoryBeatDef[] = [
  // ==================== PROLOGUE (VALENPORT) ====================
  {
    id: 'prologue_1_intro',
    act: 'prologue',
    kind: 'intro_card',
    title: 'Prologue · I',
    subtitle: 'The Harbor Chains Drop',
    vignette: 'blight_gate',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'narrator',
        name: 'Valenport · Night',
        text: 'Green mist coils out of the dry cisterns before the watch-bells can ring.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Keep moving. The rot did not blow in from the sea—it rose from beneath the stones.',
      },
      {
        speaker: 'hero',
        name: 'You',
        text: 'Hold the inner ward. Anyone left breathing falls back behind my blade.',
        mageText: 'Keep the lantern raised. I will burn a corridor through the mist.',
      },
    ],
    chronicleTitle: 'Prologue I · The Choked Cisterns',
    chronicleSummary:
      'Valenport woke to silent bells and Blight seeping upward from its own aqueducts. Vesper’s amber lantern marked the first safe path through the Inner Circle.',
  },
  {
    id: 'prologue_2_market',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · II',
    subtitle: 'Gold Before Blood',
    vignette: 'corsair_docks',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Black-Sail Corsairs—already prying open the guild vaults while the gates still burn.',
      },
      {
        speaker: 'hero',
        name: 'You',
        text: 'Someone unlocked the harbor chains for them before the fog rose.',
        mageText: 'Smugglers do not fear the Blight. They were promised safe passage.',
      },
    ],
    chronicleTitle: 'Prologue II · The Bought Gates',
    chronicleSummary:
      'In Valenport Market, Corsair raiders looted vaults mid-siege—proof that the sea-gates were sold open from inside.',
  },
  {
    id: 'prologue_5_port_pre',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · V',
    subtitle: 'The Siegebreaker at the Chain-Tower',
    vignette: 'corsair_docks',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Look at the iron prow—my lantern burns cold. Corsairs did not forge that sigil.',
      },
      {
        speaker: 'enemy',
        name: 'The Siegebreaker',
        text: 'No fleet leaves Valenport alive tonight. Tear down the chain-tower!',
      },
    ],
    chronicleTitle: 'Prologue V · Iron Stamp of Darkness',
    chronicleSummary:
      'At Valenport Port, cold cyan fire betrayed a Darkness siege-mark bolted onto Corsair hulls.',
  },
  {
    id: 'prologue_5_port_post',
    act: 'prologue',
    kind: 'post_boss',
    title: 'Valenport Reclaimed',
    subtitle: 'The Lantern Turns East',
    vignette: 'lighthouse',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Valenport holds—barely. Out across Pelagos, every coastal beacon has gone wrong.',
      },
      {
        speaker: 'hero',
        name: 'You',
        text: 'Then we take the road to Mistwatch before the mainland forgets us.',
        mageText: 'The sea-currents feel heavy. Whatever sent the Siegebreaker is still anchored offshore.',
      },
    ],
    chronicleTitle: 'Act I Dawns · Beyond the Chain',
    chronicleSummary:
      'Breaking The Siegebreaker saved Valenport, yet dark water and twisted beacons across Pelagos pointed toward an older hand.',
  },

  // ==================== ACT 1 · PELAGOS ====================
  {
    id: 'act1_i1_intro',
    act: 'act1',
    kind: 'intro_card',
    title: 'Act I · Pelagos',
    subtitle: 'The Crooked Lighthouses',
    vignette: 'lighthouse',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Mistwatch’s beacon sweeps black instead of gold. Ships are being lured straight onto the teeth of the reef.',
      },
    ],
    chronicleTitle: 'Pelagos I-1 · False Beacons',
    chronicleSummary:
      'Pelagos’ outer strait lay choked in Corsair wrecks and pale Blight fog as coastal beacons lured relief skiffs onto the rocks.',
  },
  {
    id: 'act1_i5_reef_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Reef Trade City Freed',
    subtitle: 'Empty Vaults',
    vignette: 'drowned_crown',
    lanternTone: 'violet',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Odd… the gold chests are untouched, yet every pre-cataclysm sea chart is missing.',
      },
      {
        speaker: 'hero',
        name: 'You',
        text: 'They are not looting Pelagos. They are hunting something buried under it.',
        mageText: 'My lantern shivered—violet, not cyan. Someone above the Corsairs wants a buried seal.',
      },
    ],
    chronicleTitle: 'Pelagos I-5 · Missing Sea Charts',
    chronicleSummary:
      'Reef Trade City’s coin remained untouched while ancient charts vanished—revealing that Darkness sought a sunken Pelagos seal.',
  },
  {
    id: 'act1_frostcrown_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Frostcrown Spire',
    subtitle: 'A Severed Tether',
    vignette: 'frost_spire',
    lanternTone: 'violet',
    bossPortraitId: 'frostcrown_spire',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Valkor died staring upward—not at us. Something was watching through the ice.',
      },
    ],
    chronicleTitle: 'Frostcrown · Glass Above the Ice',
    chronicleSummary:
      'When Frostcrown’s Void-Warden fell, the spire’s frozen runes cracked in violet fractures—echoing an unseen observer above Darkness.',
  },
  {
    id: 'act1_malakor_escape',
    act: 'act1',
    kind: 'post_boss',
    title: 'Rift Torn Open',
    subtitle: 'Escaped Toward Terravora',
    vignette: 'abyss_rift',
    lanternTone: 'violet',
    enemyName: 'Malakor',
    lines: [
      {
        speaker: 'enemy',
        name: 'Malakor',
        text: 'Enough. Keep this drowned doorstep—the Eye already looks toward Terravora.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'He slipped through the seam! Look at the Order web—his thread tore east across the strait.',
      },
    ],
    chronicleTitle: 'The Missing Harbinger · Eastward Rift',
    chronicleSummary:
      'Cornered in Pelagos, the Rift-Mask Envoy Malakor shattered his own anchor and vanished across the Amberfin Strait toward Terravora.',
  },
  {
    id: 'act1_i13_pyra_pre',
    act: 'act1',
    kind: 'pre_boss',
    title: 'Solstice Harbor · City Hall',
    subtitle: 'The Burning Blockade',
    vignette: 'cinder_harbor',
    lanternTone: 'cyan',
    bossPortraitId: 'solstice_harbor',
    lines: [
      {
        speaker: 'enemy',
        name: 'Pyra, Cinder Warlord',
        text: 'Stand aside, mortal. If we do not seal the eastern bay tonight, the Siren below wakes.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'She isn’t conquering Solstice Harbor—she’s barricading it against the sea.',
      },
    ],
    chronicleTitle: 'Pelagos I-13 · Solstice Ember',
    chronicleSummary:
      'General Pyra turned Solstice Harbor into a furnace wall—desperate to keep something deeper beneath Pelagos from rising.',
  },
  {
    id: 'act1_i13_pyra_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Darkness Breaks',
    subtitle: 'Yet the Sea Refuses Silence',
    vignette: 'drowned_crown',
    lanternTone: 'violet',
    bossPortraitId: 'solstice_harbor',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Pyra’s banner is ash—yet the tide is rising black. Something answered her fall.',
      },
      {
        speaker: 'hero',
        name: 'You',
        text: 'A Harbinger. Wait at the seawall while I cut the source out of the bay.',
        mageText: 'The sky above the bay just stopped breathing. Thalassa is surfacing.',
      },
    ],
    chronicleTitle: 'False Dawn at Solstice',
    chronicleSummary:
      'Toppling Act I’s sole Darkness General did not calm Pelagos; an abyssal tide answered from the outer bay.',
  },
  {
    id: 'act1_thalassa_pre',
    act: 'act1',
    kind: 'pre_boss',
    title: 'Act I Finale',
    subtitle: 'The Drowned Siren',
    vignette: 'drowned_crown',
    lanternTone: 'violet',
    bossPortraitId: 'water',
    lines: [
      {
        speaker: 'enemy',
        name: 'Thalassa',
        text: 'Little sparks in iron and cloth… you broke the leash-holders, not the chain.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'Look behind her crown—violet silk stretching straight into the clouds above Astralis.',
      },
    ],
    chronicleTitle: 'Thalassa of the Black Bay',
    chronicleSummary:
      'Thalassa emerged from Solstice Bay crowned in violet silk—confirming the Demon King’s Generals were only pawns below The Order.',
  },
  {
    id: 'act1_thalassa_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Pelagos Unbound',
    subtitle: 'Beyond the Storm-Wall',
    vignette: 'storm_wall',
    lanternTone: 'violet',
    bossPortraitId: 'water',
    lines: [
      {
        speaker: 'narrator',
        name: 'Solstice Horizon',
        text: 'No victory horn sounds. The sea goes flat as black glass, parting only enough to reveal an amber wall of lightning to the east.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        text: 'One Harbinger drowned, one escaped across that storm-wall. When your strength is forged, Terravora waits.',
      },
    ],
    chronicleTitle: 'End of Act I · The Quiet Horizon',
    chronicleSummary:
      'Thalassa fell into dead-calm water without fanfare. Beyond the eastern storm-wall, Malakor’s torn trail vanished into the stone mesas of Terravora.',
  },
];

export const STORY_BATTLE_BARKS: Record<string, BattleBarkDef[]> = {
  'The Siegebreaker': [
    {
      id: 'bark_siege_start',
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'cyan',
      text: 'Cold flame on the prow—strike its chain!',
    },
    {
      id: 'bark_siege_55',
      triggerHpPct: 55,
      speaker: 'boss',
      name: 'The Siegebreaker',
      lanternTone: 'cyan',
      text: 'The port belongs to Darkness!',
    },
  ],
  'Valkor, Void-Warden': [
    {
      id: 'bark_valkor_55',
      triggerHpPct: 55,
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'violet',
      text: 'The ice mirrors an eye above us.',
    },
  ],
  'Pyra, Cinder Warlord': [
    {
      id: 'bark_pyra_start',
      speaker: 'boss',
      name: 'Pyra',
      lanternTone: 'amber',
      text: 'You cannot survive what waits offshore!',
    },
    {
      id: 'bark_pyra_50',
      triggerHpPct: 50,
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'violet',
      text: 'She is terrified of the deep water.',
    },
  ],
  'Malakor, Rift-Mask Envoy': [
    {
      id: 'bark_malakor_55',
      triggerHpPct: 55,
      speaker: 'boss',
      name: 'Malakor',
      lanternTone: 'violet',
      text: 'A rift waits east—you are too slow!',
    },
  ],
  'Thalassa': [
    {
      id: 'bark_thalassa_start',
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'violet',
      text: 'My lantern went dead violet—brace!',
    },
    {
      id: 'bark_thalassa_50',
      triggerHpPct: 50,
      speaker: 'boss',
      name: 'Thalassa',
      lanternTone: 'violet',
      text: 'Seven crowns sink beneath the Eye.',
    },
  ],
};

export function findBattleBarksForUnit(name: string): BattleBarkDef[] {
  const clean = name.trim();
  if (STORY_BATTLE_BARKS[clean]) return STORY_BATTLE_BARKS[clean];
  if (clean.startsWith('Thalassa')) return STORY_BATTLE_BARKS['Thalassa'];
  if (clean.startsWith('Malakor')) return STORY_BATTLE_BARKS['Malakor, Rift-Mask Envoy'];
  if (clean.startsWith('Pyra')) return STORY_BATTLE_BARKS['Pyra, Cinder Warlord'];
  if (clean.startsWith('Valkor')) return STORY_BATTLE_BARKS['Valkor, Void-Warden'];
  return [];
}

export function getHeroStoryText(line: StoryDialogueLine, heroClass: HeroClassId): string {
  if (heroClass === 'mage' && line.mageText) return line.mageText;
  return line.text;
}
